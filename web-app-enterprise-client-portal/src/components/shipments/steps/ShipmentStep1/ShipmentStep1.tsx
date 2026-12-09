'use client'

import { forwardRef, useCallback, useEffect, useRef, useState } from 'react'

import { useRouter, useParams } from 'next/navigation'

import { useForm, Controller, useFieldArray } from 'react-hook-form'
import type { TextFieldProps } from '@mui/material/TextField'
import { Alert, Box, Card, CardContent, Divider, Grid, Typography } from '@mui/material'
import Button from '@mui/material/Button'
import { sileo } from 'sileo'

import type { Locale } from '@configs/i18n'

import CustomTextField from '@core/components/mui/TextField'
import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'
import DirectionalIcon from '@/components/DirectionalIcon'

import { getLocalizedUrl } from '@/utils/i18n'
import { getProducts } from '@/services/orders/products.service'
import { ScreenWhereIsUSed } from '@/interfaces/common/Companies'

import { TypeFlowEnum, type IShipmentStep1Props } from '@/interfaces/shipment/ShipmentStep'
import type { IShipmentFilesUpload } from '@/interfaces/shipment/ShipmentFiles'
import type { IProduct } from '@/interfaces/orders/Products'
import { ShipmentFiles } from '@components/shipments/files/ShipmentFiles/ShipmentFiles'
import { ModalSelectProduct } from '@components/shipments/steps/ModalSelectProduct'

// ============================================================
// DatePicker input
// ============================================================

interface PickerInputProps extends Omit<TextFieldProps, 'label'> {
  label?: string
  error?: boolean
}

const PickerInput = forwardRef<HTMLInputElement, PickerInputProps>((props, ref) => (
  <CustomTextField
    inputRef={ref}
    fullWidth
    {...props}
    label={props.label || ''}
    className='is-full'
    error={props.error}
  />
))

PickerInput.displayName = 'PickerInput'

// ============================================================
// Constantes de estilo
// ============================================================

const MATERIAL_ICON_BOX_SX = {
  width: 100,
  height: 100,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: 'action.hover',
  borderRadius: 2,
  border: '2px dashed',
  borderColor: 'divider',
  flexShrink: 0
} as const

// ============================================================
// Componente principal
// ============================================================

export const ShipmentStep1 = ({ handleNext, shipment, setShipment, typeFlow }: IShipmentStep1Props) => {
  const router = useRouter()
  const { lang: locale } = useParams()

  // Estado de fechas
  const [startDate, setStartDate] = useState<Date>(new Date())
  const [endDate, setEndDate] = useState<Date>(new Date())

  // Estado de UI
  const [errorInDates, setErrorInDates] = useState(false)
  const [errorInMaterial, setErrorInMaterial] = useState<number[]>([])
  const [filesUpload, setFilesUpload] = useState<IShipmentFilesUpload[]>([])

  // Productos
  const [haveProducts, setHaveProducts] = useState(false)
  const [productsTable, setProductsTable] = useState<IProduct[]>([])
  const [openModalSelectProduct, setOpenModalSelectProduct] = useState(false)
  const [productSelect, setProductSelect] = useState<IProduct | null>(null)
  const [indexMaterialToFill, setIndexMaterialToFill] = useState(0)

  const { control, handleSubmit, watch, setValue } = useForm()

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'materials'
  })

  const initialized = useRef(false)

  // ============================================================
  // Inicialización
  // ============================================================

  useEffect(() => {
    if (initialized.current) return
    initialized.current = true

    // Si es nuevo y no hay materiales previos, agregar uno vacío
    if (typeFlow === TypeFlowEnum.NEW && shipment.materials.length === 0) {
      append({
        id: '',
        material: '',
        high: '',
        height: '',
        width: '',
        piece: '',
        weight: '',
        totalWeight: '',
        description: '',
        customerProductId: ''
      })
    }

    // Si hay materiales previos (regresó de otro step o es edición), llenarlos
    if (shipment.materials.length > 0) {
      fillFormMaterial()
    }

    fillDataToForm()
    fetchProducts()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Cuando se selecciona un producto desde el modal
  useEffect(() => {
    if (productSelect === null) return

    const i = indexMaterialToFill

    setValue(`materials[${i}].material`, productSelect.name)
    setValue(`materials[${i}].height`, productSelect.heigth)
    setValue(`materials[${i}].high`, productSelect.high)
    setValue(`materials[${i}].width`, productSelect.width)
    setValue(`materials[${i}].piece`, productSelect.piece)
    setValue(`materials[${i}].weight`, productSelect.weight)
    setValue(`materials[${i}].description`, productSelect.description)
    setValue(`materials[${i}].customerProductId`, productSelect.customerProductId)
    calcularPesoTotal(i)

    // Limpiar error de este material si existía
    setErrorInMaterial(prev => prev.filter(idx => idx !== i))

    setProductSelect(null)
  }, [productSelect]) // eslint-disable-line react-hooks/exhaustive-deps

  // ============================================================
  // Fetch de productos
  // ============================================================

  const fetchProducts = useCallback(async () => {
    try {
      const response = await getProducts('', 0, 100)

      if (response.content.length > 0) {
        setHaveProducts(true)
        setProductsTable(response.content)
      }
    } catch {
      // Si falla, haveProducts queda false y se muestra el Alert
    }
  }, [])

  // ============================================================
  // Llenado de formulario
  // ============================================================

  const fillDataToForm = () => {
    if (shipment.startDate && shipment.endDate && shipment.startDate !== '' && shipment.endDate !== '') {
      setStartDate(new Date(shipment.startDate))
      setEndDate(new Date(shipment.endDate))
      setValue('permitionsDescription', shipment.permitionsDescription ?? '')
    }

    if (shipment.files.length > 0) {
      setFilesUpload(
        shipment.files.map((file: IShipmentFilesUpload) => ({
          temporaryFileId: (file as unknown as { shipmentFilesId?: string }).shipmentFilesId ?? file.temporaryFileId,
          fileName: (file as unknown as { filename?: string }).filename ?? file.fileName,
          urlFile: (file as unknown as { files?: string }).files ?? file.urlFile
        }))
      )
    }
  }

  const fillFormMaterial = () => {
    if (!shipment.materials) return

    // @ts-ignore
    shipment.materials.forEach((item: Record<string, unknown>) => {
      append({
        id: item.shipmentMaterialId ?? item.id ?? '',
        material: item.material,
        high: item.high,
        height: item.heigth ?? item.height,
        width: item.width,
        piece: item.piece,
        weight: item.weight,
        totalWeight: item.totalWeight ?? '',
        description: item.description ?? '',
        customerProductId: item.customerProductId ?? ''
      })
    })
  }

  // ============================================================
  // Handlers de materiales
  // ============================================================

  const handleNewMaterial = useCallback(() => {
    append({
      id: '',
      material: '',
      high: '',
      height: '',
      width: '',
      piece: '',
      weight: '',
      totalWeight: '',
      description: '',
      customerProductId: ''
    })
  }, [append])

  const handleRemoveMaterial = useCallback(
    (index: number) => {
      remove(index)

      setShipment({
        ...shipment,
        materials: shipment.materials.filter((_, i) => i !== index)
      })
    },
    [remove, shipment, setShipment]
  )

  const handleOnlyNumber = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>, index: number, fieldName: string) => {
      const onlyNumber = event.target.value.replace(/\D/g, '')

      setValue(`materials[${index}].${fieldName}`, onlyNumber)
    },
    [setValue]
  )

  const calcularPesoTotal = useCallback(
    (index: number) => {
      const pieces = Number(watch(`materials[${index}].piece`)) || 0
      const weight = Number(watch(`materials[${index}].weight`)) || 0

      setValue(`materials[${index}].totalWeight`, pieces * weight)
    },
    [watch, setValue]
  )

  const handleOpenModalSelectProduct = useCallback((index: number) => {
    setOpenModalSelectProduct(true)
    setIndexMaterialToFill(index)
  }, [])

  const isDangerMaterial = useCallback(
    (index: number): boolean => {
      const name = watch(`materials[${index}].material`)
      const product = productsTable.find(item => item.name === name)

      return Boolean(product?.dangerMaterialKey)
    },
    [watch, productsTable]
  )

  // ============================================================
  // Validación y submit
  // ============================================================

  const validateDates = useCallback((): boolean => {
    if (typeFlow === TypeFlowEnum.NEW && startDate < new Date()) {
      sileo.warning({ title: 'Fecha inválida', description: 'La fecha de inicio es menor a la fecha actual' })
      setErrorInDates(true)

      return false
    }

    setErrorInDates(false)

    return true
  }, [typeFlow, startDate])

  const validateMaterials = useCallback((): boolean => {
    const materials = watch('materials')
    let hasError = false
    const newErrorIndices: number[] = []

    for (let i = 0; i < fields.length; i++) {
      const element = watch(`materials[${i}]`)

      // Si este material no tiene nombre/producto seleccionado
      if (!element?.material || element.material.trim() === '') {
        newErrorIndices.push(i)
        hasError = true

        continue
      }

      // Validar dimensiones
      const dimensions = [element?.height, element?.high, element?.piece, element?.weight]

      if (dimensions.includes('') || dimensions.includes(undefined)) {
        newErrorIndices.push(i)
        hasError = true
      }
    }

    // Actualizar todos los errores de una vez
    setErrorInMaterial(newErrorIndices)

    if (newErrorIndices.length === fields.length) {
      // Todos los materiales están vacíos
      sileo.error({ title: 'Sin materiales', description: 'Debes seleccionar al menos un material para continuar' })

      return false
    }

    if (hasError) {
      sileo.warning({ title: 'Materiales incompletos', description: 'Revisa los materiales marcados antes de continuar' })

      return false
    }

    return true
  }, [fields, watch])

  const onSubmit = useCallback(() => {
    if (!validateDates()) return
    if (!validateMaterials()) return

    const permission = watch('permitionsDescription')
    const materials = watch('materials')

    setShipment({
      ...shipment,
      startDate,
      endDate,
      materials,
      permitionsDescription: permission ?? '',
      files: filesUpload
    })

    handleNext()
  }, [validateDates, validateMaterials, shipment, startDate, endDate, filesUpload, watch, setShipment, handleNext])

  // ============================================================
  // Navegación
  // ============================================================

  const handleNavigate = useCallback(() => {
    router.push(getLocalizedUrl('/shipments/board', locale as Locale))
  }, [router, locale])

  // ============================================================
  // Render
  // ============================================================

  return (
    <div className='mbe-5'>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={6} sx={{ mt: 1 }}>

          {/* ===================== SECCIÓN: FECHAS ===================== */}
          <Grid size={12}>
            <Typography variant='h5'>Fecha de carga y entrega</Typography>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <AppReactDatepicker
              selectsStart
              selected={startDate}
              startDate={startDate}
              endDate={endDate}
              showTimeSelect
              timeFormat='HH:mm'
              timeIntervals={15}
              dateFormat='yyyy-MM-dd HH:mm'
              locale='es'
              customInput={<PickerInput label='Fecha de carga' />}
              onChange={(date: Date | null) => {
                if (!date) return

                setStartDate(date)

                if (date > endDate) setEndDate(date)
              }}
            />
            {errorInDates && (
              <Typography variant='caption' color='error' sx={{ mt: 0.5 }}>
                Ocurrió un error en las fechas seleccionadas
              </Typography>
            )}
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <AppReactDatepicker
              selectsEnd
              id='event-end-date'
              endDate={endDate}
              selected={endDate}
              minDate={startDate}
              startDate={startDate}
              showTimeSelect
              timeFormat='HH:mm'
              timeIntervals={15}
              dateFormat='yyyy-MM-dd HH:mm'
              locale='es'
              customInput={<PickerInput label='Fecha de entrega' />}
              onChange={(date: Date | null) => {
                if (!date) return

                setEndDate(new Date(date))
              }}
            />
            {errorInDates && (
              <Typography variant='caption' color='error' sx={{ mt: 0.5 }}>
                Ocurrió un error en las fechas seleccionadas
              </Typography>
            )}
          </Grid>

          {/* ===================== SECCIÓN: MATERIALES ===================== */}
          <Grid size={12}>
            <Divider sx={{ my: 2 }} />
            <Typography variant='h5'>Materiales a transportar</Typography>
          </Grid>

          {/* Alert si no hay productos */}
          {!haveProducts && (
            <Grid size={12}>
              <Alert
                severity='info'
                action={
                  <Button
                    onClick={() => router.push(getLocalizedUrl('/products/add', locale as Locale))}
                    variant='contained'
                    color='success'
                    size='small'
                  >
                    Ir a agregar productos
                  </Button>
                }
              >
                <Typography variant='subtitle2' fontWeight='bold'>Atención</Typography>
                <Typography variant='body2'>
                  Para poder agregar materiales a la orden es necesario agregarlos en la sección de Mis productos.
                  ¿Deseas ir a agregar un material?
                </Typography>
              </Alert>
            </Grid>
          )}

          {/* Lista de materiales */}
          {haveProducts && (
            <Grid size={12}>
              {fields.map((field, index) => (
                <Card
                  key={field.id || index}
                  variant='outlined'
                  sx={{
                    mb: 3,
                    overflow: 'visible',
                    ...(errorInMaterial.includes(index) && {
                      borderColor: 'error.main',
                      borderWidth: 2
                    })
                  }}
                >
                  <CardContent>
                    <Grid container spacing={4}>
                      {/* Ícono del material */}
                      <Grid
                        size={{ xs: 12, sm: 2 }}
                        sx={{
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'flex-start',
                          alignItems: 'center',
                          pt: 1
                        }}
                      >
                        <Box sx={MATERIAL_ICON_BOX_SX}>
                          <i className='tabler-package' style={{ fontSize: 40, color: '#7c4dff' }} />
                          <Typography variant='caption' color='text.secondary' sx={{ mt: 0.5 }}>
                            Material {index + 1}
                          </Typography>
                        </Box>

                        {isDangerMaterial(index) && (
                          <Typography
                            variant='caption'
                            sx={{ color: 'error.main', fontWeight: 'bold', mt: 1, textAlign: 'center' }}
                          >
                            ⚠ Material Peligroso
                          </Typography>
                        )}
                      </Grid>

                      {/* Formulario del material */}
                      <Grid size={{ xs: 12, sm: 10 }}>
                        <Grid container spacing={3}>
                          {/* Nombre + botones */}
                          <Grid size={{ xs: 12, sm: 6 }}>
                            <Controller
                              name={`materials[${index}].material`}
                              control={control}
                              render={({ field: { value, onChange } }) => (
                                <CustomTextField
                                  fullWidth
                                  value={value ?? ''}
                                  onChange={onChange}
                                  autoComplete='off'
                                  label='Nombre del material'
                                  disabled
                                  placeholder='Tarimas de madera'
                                />
                              )}
                            />
                          </Grid>

                          <Grid
                            size={{ xs: 12, sm: 6 }}
                            sx={{ display: 'flex', alignItems: 'flex-end', gap: 2 }}
                          >
                            <Button
                              variant='contained'
                              color='primary'
                              type='button'
                              endIcon={<i className='tabler-box' />}
                              onClick={() => handleOpenModalSelectProduct(index)}
                            >
                              Seleccionar
                            </Button>
                            {fields.length > 1 && (
                              <Button
                                variant='tonal'
                                color='secondary'
                                type='button'
                                onClick={() => handleRemoveMaterial(index)}
                              >
                                Eliminar
                              </Button>
                            )}
                          </Grid>

                          {/* Alerta si no se ha seleccionado producto */}
                          {errorInMaterial.includes(index) && !watch(`materials[${index}].material`) && (
                            <Grid size={12}>
                              <Alert
                                severity='warning'
                                icon={<i className='tabler-alert-triangle' />}
                                sx={{ py: 1 }}
                              >
                                <Typography variant='body2' fontWeight={500}>
                                  Selecciona un producto para este material o elimínalo antes de continuar.
                                </Typography>
                              </Alert>
                            </Grid>
                          )}

                          {/* Campos de dimensiones */}
                          {watch(`materials[${index}].material`) && (
                            <>
                              <Grid size={{ xs: 6, sm: 4 }}>
                                <Controller
                                  name={`materials[${index}].height`}
                                  control={control}
                                  render={({ field: { value } }) => (
                                    <CustomTextField
                                      fullWidth
                                      value={value ?? ''}
                                      onChange={e =>
                                        handleOnlyNumber(e as React.ChangeEvent<HTMLInputElement>, index, 'height')
                                      }
                                      autoComplete='off'
                                      label='Largo (cm)'
                                      placeholder='Ej. 200'
                                    />
                                  )}
                                />
                              </Grid>
                              <Grid size={{ xs: 6, sm: 4 }}>
                                <Controller
                                  name={`materials[${index}].high`}
                                  control={control}
                                  render={({ field: { value } }) => (
                                    <CustomTextField
                                      fullWidth
                                      value={value ?? ''}
                                      onChange={e =>
                                        handleOnlyNumber(e as React.ChangeEvent<HTMLInputElement>, index, 'high')
                                      }
                                      autoComplete='off'
                                      label='Alto (cm)'
                                      placeholder='Ej. 200'
                                    />
                                  )}
                                />
                              </Grid>
                              <Grid size={{ xs: 6, sm: 4 }}>
                                <Controller
                                  name={`materials[${index}].width`}
                                  control={control}
                                  render={({ field: { value } }) => (
                                    <CustomTextField
                                      fullWidth
                                      value={value ?? ''}
                                      onChange={e =>
                                        handleOnlyNumber(e as React.ChangeEvent<HTMLInputElement>, index, 'width')
                                      }
                                      autoComplete='off'
                                      label='Ancho (cm)'
                                      placeholder='Ej. 200'
                                    />
                                  )}
                                />
                              </Grid>
                              <Grid size={{ xs: 6, sm: 4 }}>
                                <Controller
                                  name={`materials[${index}].piece`}
                                  control={control}
                                  render={({ field: { value } }) => (
                                    <CustomTextField
                                      fullWidth
                                      value={value ?? ''}
                                      onChange={e =>
                                        handleOnlyNumber(e as React.ChangeEvent<HTMLInputElement>, index, 'piece')
                                      }
                                      onBlur={() => calcularPesoTotal(index)}
                                      autoComplete='off'
                                      label='Piezas a transportar'
                                      placeholder='Ej. 200'
                                    />
                                  )}
                                />
                              </Grid>
                              <Grid size={{ xs: 6, sm: 4 }}>
                                <Controller
                                  name={`materials[${index}].weight`}
                                  control={control}
                                  render={({ field: { value } }) => (
                                    <CustomTextField
                                      fullWidth
                                      value={value ?? ''}
                                      onChange={e =>
                                        handleOnlyNumber(e as React.ChangeEvent<HTMLInputElement>, index, 'weight')
                                      }
                                      onBlur={() => calcularPesoTotal(index)}
                                      autoComplete='off'
                                      label='Peso por pieza (kg)'
                                      placeholder='Ej. 200'
                                    />
                                  )}
                                />
                              </Grid>
                              <Grid size={{ xs: 6, sm: 4 }}>
                                <Controller
                                  name={`materials[${index}].totalWeight`}
                                  control={control}
                                  render={({ field: { value, onChange } }) => (
                                    <CustomTextField
                                      fullWidth
                                      value={value ?? ''}
                                      onChange={onChange}
                                      disabled
                                      autoComplete='off'
                                      label='Peso total (kg)'
                                      placeholder='Ingresa piezas y peso'
                                    />
                                  )}
                                />
                              </Grid>
                              <Grid size={12}>
                                <Controller
                                  name={`materials[${index}].description`}
                                  control={control}
                                  render={({ field: { value, onChange } }) => (
                                    <CustomTextField
                                      fullWidth
                                      rows={2}
                                      multiline
                                      value={value ?? ''}
                                      onChange={onChange}
                                      autoComplete='off'
                                      label='Observaciones del material'
                                      placeholder='Ej. Material delicado, requiere cuidado especial'
                                    />
                                  )}
                                />
                              </Grid>

                              {errorInMaterial.includes(index) && (
                                <Grid size={12}>
                                  <Alert
                                    severity='error'
                                    icon={<i className='tabler-alert-circle' />}
                                    sx={{ py: 1 }}
                                  >
                                    <Typography variant='body2' fontWeight={500}>
                                      Completa todos los campos de dimensiones y peso de este material.
                                    </Typography>
                                  </Alert>
                                </Grid>
                              )}
                            </>
                          )}
                        </Grid>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              ))}

              {/* Botón agregar material */}
              {fields.length <= 10 && (
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                  <Button
                    type='button'
                    variant='contained'
                    endIcon={<i className='tabler-plus' />}
                    onClick={handleNewMaterial}
                  >
                    Agregar Material
                  </Button>
                </Box>
              )}
            </Grid>
          )}

          {/* ===================== SECCIÓN: DOCUMENTOS ===================== */}
          <Grid size={12}>
            <Divider sx={{ my: 2 }} />
            <Typography variant='h5'>Documentos de la orden</Typography>
          </Grid>

          <Grid size={12}>
            <ShipmentFiles filesUpload={filesUpload} setFilesUpload={setFilesUpload} />
          </Grid>

          {/* ===================== SECCIÓN: OBSERVACIONES ===================== */}
          <Grid size={12}>
            <Controller
              name='permitionsDescription'
              control={control}
              render={({ field }) => (
                <CustomTextField
                  {...field}
                  value={field.value ?? ''}
                  fullWidth
                  autoComplete='off'
                  rows={3}
                  multiline
                  label='Observaciones generales'
                  placeholder='Ej. Es necesario portar casco de seguridad para ingresar a la planta...'
                />
              )}
            />
          </Grid>

          {/* ===================== BOTONES ===================== */}
          <Grid size={12} className='flex justify-between' sx={{ mt: 2 }}>
            <Button
              variant='tonal'
              color='secondary'
              onClick={handleNavigate}
              startIcon={<DirectionalIcon ltrIconClass='tabler-arrow-left' rtlIconClass='tabler-arrow-right' />}
            >
              Cancelar
            </Button>
            <Button
              variant='contained'
              type='submit'
              disabled={!haveProducts}
              endIcon={<DirectionalIcon ltrIconClass='tabler-arrow-right' rtlIconClass='tabler-arrow-left' />}
            >
              Siguiente
            </Button>
          </Grid>
        </Grid>
      </form>

      <ModalSelectProduct
        viewModal={openModalSelectProduct}
        setViewModal={setOpenModalSelectProduct}
        screenWhereIsUsed={ScreenWhereIsUSed.NEW_ORDER}
        setProductSelected={setProductSelect}
      />
    </div>
  )
}
