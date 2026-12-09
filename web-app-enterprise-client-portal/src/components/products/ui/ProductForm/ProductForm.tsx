'use client'

import { useEffect, useState, useCallback } from 'react'

import { useRouter, useParams } from 'next/navigation'

import { useForm, Controller } from 'react-hook-form'
import { sileo } from 'sileo'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import Alert from '@mui/material/Alert'
import AlertTitle from '@mui/material/AlertTitle'

// Component Imports
import { InputSATCatalog } from '@/components/products'
import { PackagingInput } from '@/components/products/ui/PackagingInput/PackagingInput'
import Spinner from '@/components/spinner/Spinner'

// Service Imports
import { saveProduct, updateProduct, getProductById } from '@/services/orders/products.service'

// Type Imports
import type { IProduct, IProductForm } from '@/interfaces/orders/Products'
import { ProductFormEnum } from '@/interfaces/orders/Products'

// Utils
import { getLocalizedUrl } from '@/utils/i18n'

// ============================================================
// Props extendidas para reutilización en modal
// ============================================================

interface ProductFormProps extends IProductForm {
  /** Si se pasa, se llama con el producto creado/actualizado en vez de navegar */
  onSuccess?: (product: IProduct) => void
  /** Si se pasa, se usa como acción de cancelar en vez de navegar */
  onCancel?: () => void
  /** Si true, renderiza sin Card wrapper (para uso dentro de modal) */
  embedded?: boolean
}

export const ProductForm = ({ action, id, onSuccess, onCancel, embedded = false }: ProductFormProps) => {
  const [loading, setLoading] = useState<boolean>(false)
  const [fetching, setFetching] = useState<boolean>(false)
  const [dangerMaterialValue, setDangerMaterialValue] = useState<string>('0')
  const [error, setError] = useState<string | null>(null)

  const router = useRouter()
  const params = useParams()
  const { lang: locale } = params

  const isEditMode = action === ProductFormEnum.EDIT_PRODUCT

  const {
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors }
  } = useForm<Partial<IProduct>>({
    defaultValues: {
      name: '',
      alias: '',
      description: '',
      productKey: '',
      unitKey: '',
      high: undefined,
      width: undefined,
      heigth: undefined,
      weight: undefined,
      piece: undefined,
      dangerMaterialKey: null,
      packagingKey: null,
      active: true
    }
  })

  // Watch weight and piece to calculate total weight
  const weight = watch('weight')
  const piece = watch('piece')
  const weightNum = parseFloat(weight as any) || 0
  const pieceNum = parseInt(piece as any, 10) || 0
  const totalWeight = weightNum * pieceNum

  // Determine danger level and UI state
  const isDangerousConfirmed = dangerMaterialValue === '1'
  const isPotentiallyDangerous = dangerMaterialValue === '0,1'
  const showDangerFields = isDangerousConfirmed || isPotentiallyDangerous
  const dangerFieldsRequired = isDangerousConfirmed

  // Fetch product data in edit mode
  const fetchProductData = useCallback(
    async () => {
      if (!id) return

      setFetching(true)

      try {
        const product = await getProductById(id)

        reset({
          name: product.name,
          alias: product.alias,
          description: product.description,
          productKey: product.productKey,
          unitKey: product.unitKey,
          high: product.high,
          width: product.width,
          heigth: product.heigth,
          weight: product.weight,
          piece: product.piece,
          dangerMaterialKey: product.dangerMaterialKey,
          packagingKey: product.packagingKey,
          active: product.active
        })

        if (product.productKey) {
          try {
            const { getCatalogKeyProduct } = await import('@/services/sat')
            const catalogResponse: any = await getCatalogKeyProduct(product.productKey)
            const items = catalogResponse?.content || catalogResponse || []

            const catalogItem = items.find((item: any) =>
              item.claveProdServiceId === product.productKey ||
              item.key === product.productKey ||
              item.clave === product.productKey
            )

            if (catalogItem?.dangerMaterial) {
              setDangerMaterialValue(catalogItem.dangerMaterial)
            }
          } catch (error) {
            console.error('Error fetching product catalog info:', error)
          }
        }
      } catch (error) {
        console.error('Error fetching product:', error)
        sileo.error({ title: 'Error', description: 'Error al cargar el producto' })
        setError(error instanceof Error ? error.message : 'Error al cargar el producto')
      } finally {
        setFetching(false)
      }
    },
    [id, reset]
  )

  useEffect(() => {
    if (isEditMode && id) {
      fetchProductData()
    }
  }, [isEditMode, id, fetchProductData])

  const onSubmit = async (data: Partial<IProduct>) => {
    setLoading(true)

    try {
      const processedData = {
        ...data,
        heigth: parseFloat(data.heigth as any) || 0,
        high: parseFloat(data.high as any) || 0,
        width: parseFloat(data.width as any) || 0,
        weight: parseFloat(data.weight as any) || 0,
        piece: parseInt(data.piece as any, 10) || 1
      }

      let result: any

      if (isEditMode && id) {
        result = await updateProduct({ ...processedData, customerProductId: id })
        sileo.success({ title: 'Éxito', description: 'Producto actualizado correctamente' })
      } else {
        result = await saveProduct(processedData)
        sileo.success({ title: 'Éxito', description: 'Producto creado correctamente' })
      }

      // Si hay callback, devolver el producto en vez de navegar
      if (onSuccess) {
        onSuccess(result as IProduct)

        return
      }

      // Navegación por defecto (cuando se usa standalone)
      const listUrl = getLocalizedUrl('/products/list', locale as string)

      router.push(listUrl)
    } catch (error: any) {
      console.error('Error saving product:', error)
      sileo.error({ title: 'Error', description: error?.message || 'Error al guardar el producto' })
      setError(error instanceof Error ? error.message : 'Error al guardar el producto')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    // Si hay callback, usarlo en vez de navegar
    if (onCancel) {
      onCancel()

      return
    }

    const listUrl = getLocalizedUrl('/products/list', locale as string)

    router.push(listUrl)
  }

  if (fetching) {
    return <Spinner />
  }

  if (error) {
    throw error
  }

  // ============================================================
  // El formulario en sí (reutilizable con o sin Card wrapper)
  // ============================================================

  const formContent = (
    <form onSubmit={handleSubmit(onSubmit)} id='product-form'>
      <Grid container spacing={3}>
        {/* Nombre del producto */}
        <Grid size={{ xs: 12 }}>
          <Controller
            name='name'
            control={control}
            rules={{ required: 'El nombre es requerido' }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label='Nombre del producto'
                placeholder='Ej: Tarimas de madera'
                error={!!errors.name}
                helperText={errors.name?.message}
              />
            )}
          />
        </Grid>

        {/* Dimensiones: Largo, Alto, Ancho */}
        <Grid size={{ xs: 12, sm: 4 }}>
          <Controller
            name='heigth'
            control={control}
            rules={{
              required: 'Este campo es requerido',
              pattern: { value: /^\d*\.?\d+$/, message: 'Ingrese un número válido' },
              validate: (value) => {
                const num = parseFloat(value as any)

                return num >= 0.01 || 'El valor mínimo es 0.01'
              }
            }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label='Largo (m)'
                placeholder='Ej. 1.2'
                error={!!errors.heigth}
                helperText={errors.heigth?.message}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Controller
            name='high'
            control={control}
            rules={{
              required: 'Este campo es requerido',
              pattern: { value: /^\d*\.?\d+$/, message: 'Ingrese un número válido' },
              validate: (value) => {
                const num = parseFloat(value as any)

                return num >= 0.01 || 'El valor mínimo es 0.01'
              }
            }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label='Alto(m)'
                placeholder='Ej. 1.2'
                error={!!errors.high}
                helperText={errors.high?.message}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Controller
            name='width'
            control={control}
            rules={{
              required: 'Este campo es requerido',
              pattern: { value: /^\d*\.?\d+$/, message: 'Ingrese un número válido' },
              validate: (value) => {
                const num = parseFloat(value as any)

                return num >= 0.01 || 'El valor mínimo es 0.01'
              }
            }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label='Ancho(m)'
                placeholder='Ej. 1.2'
                error={!!errors.width}
                helperText={errors.width?.message}
              />
            )}
          />
        </Grid>

        {/* Piezas, Peso, Peso total */}
        <Grid size={{ xs: 12, sm: 4 }}>
          <Controller
            name='piece'
            control={control}
            rules={{
              required: 'Este campo es requerido',
              pattern: { value: /^\d+$/, message: 'Ingrese un número entero válido' },
              validate: (value) => {
                const num = parseInt(value as any, 10)

                return num >= 1 || 'El valor mínimo es 1'
              }
            }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label='Piezas a transportar'
                placeholder='0'
                error={!!errors.piece}
                helperText={errors.piece?.message}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Controller
            name='weight'
            control={control}
            rules={{
              required: 'Este campo es requerido',
              pattern: { value: /^\d*\.?\d+$/, message: 'Ingrese un número válido' },
              validate: (value) => {
                const num = parseFloat(value as any)

                return num > 0 || 'El peso debe ser mayor a 0'
              }
            }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label='Peso por pieza(kg)'
                placeholder='Ej. 200'
                error={!!errors.weight}
                helperText={errors.weight?.message}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <TextField
            fullWidth
            label='Peso total'
            value={totalWeight.toFixed(2)}
            disabled
            placeholder='0'
            InputProps={{ readOnly: true }}
          />
        </Grid>

        {/* Claves SAT + Alias */}
        <Grid size={{ xs: 12, sm: 4 }}>
          <Controller
            name='unitKey'
            control={control}
            rules={{ required: 'La clave de unidad SAT es requerida' }}
            render={({ field }) => (
              <InputSATCatalog
                catalogType='unit'
                value={field.value || ''}
                onChange={field.onChange}
                label='Clave unidad'
                error={!!errors.unitKey}
                helperText={errors.unitKey?.message}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Controller
            name='productKey'
            control={control}
            rules={{ required: 'La clave de producto SAT es requerida' }}
            render={({ field }) => (
              <InputSATCatalog
                catalogType='product'
                value={field.value || ''}
                onChange={field.onChange}
                onSelectionChange={(item) => {
                  if (item?.dangerMaterial !== undefined) {
                    setDangerMaterialValue(item.dangerMaterial)

                    if (item.dangerMaterial === '0') {
                      setValue('dangerMaterialKey', null)
                      setValue('packagingKey', null)
                    }
                  } else {
                    setDangerMaterialValue('0')
                  }
                }}
                label='Clave producto'
                error={!!errors.productKey}
                helperText={errors.productKey?.message}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Controller
            name='alias'
            control={control}
            rules={{ required: 'Este campo es requerido' }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label='Alias del producto'
                placeholder='Ej. Material de base'
                error={!!errors.alias}
                helperText={errors.alias?.message}
              />
            )}
          />
        </Grid>

        {/* Descripción */}
        <Grid size={{ xs: 12 }}>
          <Controller
            name='description'
            control={control}
            rules={{ required: 'Este campo es requerido' }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label='Descripción'
                placeholder='Ej. Material delicado'
                multiline
                rows={3}
                error={!!errors.description}
                helperText={errors.description?.message}
              />
            )}
          />
        </Grid>

        {/* Danger Material Alerts */}
        {isDangerousConfirmed && (
          <Grid size={{ xs: 12 }}>
            <Alert severity='error' icon={<i className='tabler-alert-circle' />}>
              <AlertTitle sx={{ fontWeight: 700 }}>Material Peligroso Confirmado</AlertTitle>
              La clave producto tiene el valor 1 en el catálogo SAT, esto indica que el producto es material
              peligroso, por favor complete los campos de abajo.
            </Alert>
          </Grid>
        )}

        {isPotentiallyDangerous && (
          <Grid size={{ xs: 12 }}>
            <Alert severity='info' icon={<i className='tabler-info-circle' />}>
              <AlertTitle sx={{ fontWeight: 700 }}>Posible Material Peligroso</AlertTitle>
              La clave producto tiene el valor 0,1 en el catálogo SAT, esto indica que el producto puede ser
              material peligroso, por favor confirme si es material peligroso o no. Si no considera que es un
              material peligroso deja los campos de abajo vacíos.
            </Alert>
          </Grid>
        )}

        {/* Material Peligroso - Conditional Fields */}
        {showDangerFields && (
          <>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Controller
                name='dangerMaterialKey'
                control={control}
                rules={
                  dangerFieldsRequired
                    ? { required: 'La clave de material peligroso es requerida' }
                    : undefined
                }
                render={({ field }) => (
                  <InputSATCatalog
                    catalogType='danger'
                    value={field.value || ''}
                    onChange={field.onChange}
                    label='Clave material peligroso'
                    error={!!errors.dangerMaterialKey}
                    helperText={errors.dangerMaterialKey?.message}
                    required={dangerFieldsRequired}
                  />
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <Controller
                name='packagingKey'
                control={control}
                rules={
                  dangerFieldsRequired ? { required: 'La clave de embalaje es requerida' } : undefined
                }
                render={({ field }) => (
                  <PackagingInput
                    value={field.value || ''}
                    onChange={field.onChange}
                    label='Clave de embalaje'
                    error={!!errors.packagingKey}
                    helperText={errors.packagingKey?.message}
                    disabled={!dangerFieldsRequired}
                  />
                )}
              />
            </Grid>
          </>
        )}

        {/* Botones — solo si NO es embedded (en modal los maneja el DialogActions) */}
        {!embedded && (
          <Grid size={{ xs: 12 }}>
            <Box display='flex' gap={2} justifyContent='flex-end' mt={2}>
              <Button
                variant='outlined'
                onClick={handleCancel}
                disabled={loading}
                startIcon={<i className='tabler-arrow-left' />}
              >
                Cancelar
              </Button>
              <Button
                type='submit'
                variant='contained'
                disabled={loading}
                startIcon={loading ? <CircularProgress size={20} /> : <i className='tabler-device-floppy' />}
              >
                {loading ? 'Guardando...' : 'Guardar'}
              </Button>
            </Box>
          </Grid>
        )}
      </Grid>
    </form>
  )

  // ============================================================
  // Render: con o sin Card wrapper
  // ============================================================

  if (embedded) {
    return formContent
  }

  return (
    <Card>
      <CardHeader
        title={isEditMode ? 'Editar Producto' : 'Registrar producto'}
        sx={{ pb: 8 }}
      />
      <CardContent sx={{ pt: 3 }}>
        {formContent}
      </CardContent>
    </Card>
  )
}
