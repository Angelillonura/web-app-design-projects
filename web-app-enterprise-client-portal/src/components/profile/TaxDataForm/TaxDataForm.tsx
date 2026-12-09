import { useEffect, useMemo, useState } from 'react'

import { sileo } from 'sileo'

import { LoadingButton } from '@mui/lab'
import { Button, FormControl, FormHelperText, MenuItem } from '@mui/material'
import Grid from '@mui/material/Grid'

import { Controller, useForm } from 'react-hook-form'

import Spinner from '@/components/spinner/Spinner'
import DirectionalIcon from '@components/DirectionalIcon'
import MaskInput from '@components/maskinput/MaskInput'
import CustomTextField from '@core/components/mui/TextField'
import { patternRfc } from '@core/utils/regex'

import type { IClientOBJ, ITaxDataForm, RequestClientDTO } from '@/interfaces/profile/TaxData'
import type { ITaxRegime, IUseCFDI } from '@/interfaces/sat/SAT'

import { updateClientTaxInformation } from '@/services/profile'
import { getCatalogTaxRegimen, getCatalogUseCFDI } from '@/services/sat'

const PHONE_MASK_OPTIONS = { mask: '(000) 000 0000' }

export const TaxDataForm = ({ client, setOpenModal, setRefresh }: IClientOBJ) => {
  const [loading, setLoading] = useState<boolean>(false)
  const [catalogTaxRegime, setCatalogTaxRegime] = useState<ITaxRegime[]>([])
  const [catalogUseCFDI, setCatalogUseCFDI] = useState<IUseCFDI[]>([])
  const [error, setError] = useState<string | null>(null)

  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors }
  } = useForm<ITaxDataForm>({
    defaultValues: {
      name: client.name ?? '',
      lastName: client.lastName ?? '',
      motherLastName: client.motherLastName ?? '',
      email: client.email ?? '',
      businessName: client.businessName ?? '',
      phone: client.phone ?? '',
      taxResidence: client.taxResidence ?? 0,
      fiscalRegime: client.fiscalRegime ?? '',
      useCFDI: client.useCFDI ?? '',
      rfcReceptor: client.rfcReceptor ?? ''
    },
    mode: 'onBlur'
  })

  // Watch RFC to determine person type (Physical/Moral)
  const watchedRfc = watch('rfcReceptor')

  // Effect to update form values when client prop changes
  useEffect(() => {
    reset({
      name: client.name ?? '',
      lastName: client.lastName ?? '',
      motherLastName: client.motherLastName ?? '',
      email: client.email ?? '',
      businessName: client.businessName ?? '',
      phone: client.phone ?? '',
      taxResidence: client.taxResidence ?? 0,
      fiscalRegime: client.fiscalRegime ?? '',
      useCFDI: client.useCFDI ?? '',
      rfcReceptor: client.rfcReceptor ?? ''
    })
  }, [client, reset])

  // Initial Data Fetching
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [taxRegimeRes, useCFDIRes] = await Promise.all([
          getCatalogTaxRegimen(),
          getCatalogUseCFDI()
        ])

        setCatalogTaxRegime(taxRegimeRes as ITaxRegime[])
        setCatalogUseCFDI(useCFDIRes as IUseCFDI[])
      } catch (err: any) {
        setError(err.message || 'Error al cargar catálogos')
      }
    }

    fetchData()
  }, [])

  // Derived state for filtering catalogs
  const isMoral = useMemo(() => {
    if (!watchedRfc) return false
    const regexMoral = /^[A-ZÑ&]{3}\d{6}[A-Z\d]{3}$/

    return regexMoral.test(watchedRfc)
  }, [watchedRfc])

  const filterCatalogTaxRegime = useMemo(() => {
    return catalogTaxRegime.filter(item => isMoral ? item.moral : item.physical)
  }, [catalogTaxRegime, isMoral])

  const filterCatalogUseCFDI = useMemo(() => {
    return catalogUseCFDI.filter(item => isMoral ? item.moral : item.physical)
  }, [catalogUseCFDI, isMoral])


  const onSubmit = async (form: ITaxDataForm) => {
    setLoading(true)

    const dto: RequestClientDTO = {
      clientId: client?.clientId as string,
      name: form.name,
      lastName: form.lastName,
      motherLastName: form.motherLastName,
      email: form.email,
      phone: form.phone,
      rfcReceptor: form.rfcReceptor,
      businessName: form.businessName,
      fiscalRegime: form.fiscalRegime,
      taxResidence: form.taxResidence.toString(),
      useCFDI: form.useCFDI
    }

    const response = await updateClientTaxInformation(dto) as any

    if (!response.error) {
      sileo.success({ title: 'Información actualizada', description: 'Se ha actualizado la información del cliente correctamente' })
      handleCancel()
    } else {
      sileo.error({ title: 'Error al actualizar', description: response.message || 'Error al actualizar información' })
    }

    setLoading(false)
  }

  const handleCancel = () => {
    setOpenModal(false)
    setRefresh(true)
  }


  if (error) {
    throw error;
  }


  return (
    <>
      {loading && <Spinner />}
      <div className='mbe-5'>


        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={6} sx={{ marginTop: 1 }}>
            {/* Name */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <Controller
                name='name'
                control={control}
                rules={{ required: true }}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    autoComplete='off'
                    label='Nombre'
                    placeholder='Juan'
                    error={!!errors.name}
                    helperText={errors.name && 'Este campo es requerido'}
                  />
                )}
              />
            </Grid>

            {/* Last Name */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <Controller
                name='lastName'
                control={control}
                rules={{ required: true }}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    autoComplete='off'
                    label='Apellido paterno'
                    placeholder='Hernandez'
                    error={!!errors.lastName}
                    helperText={errors.lastName && 'Este campo es requerido'}
                  />
                )}
              />
            </Grid>

            {/* Mother Last Name */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <Controller
                name='motherLastName'
                control={control}
                rules={{ required: true }}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    autoComplete='off'
                    label='Apellido materno'
                    placeholder='Perez'
                    error={!!errors.motherLastName}
                    helperText={errors.motherLastName && 'Este campo es requerido'}
                  />
                )}
              />
            </Grid>

            {/* RFC */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <Controller
                name='rfcReceptor'
                control={control}
                rules={{ required: true, pattern: patternRfc }}
                render={({ field: { onChange, value, ...rest } }) => (
                  <CustomTextField
                    {...rest}
                    fullWidth
                    autoComplete='off'
                    value={value}
                    onChange={e => onChange(e.target.value.toUpperCase())}
                    label='RFC'
                    placeholder='XAXX010101000'
                    error={!!errors.rfcReceptor}
                    helperText={errors.rfcReceptor && 'Este campo es requerido o formato inválido'}
                  />
                )}
              />
            </Grid>

            {/* Email */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <Controller
                name='email'
                control={control}
                rules={{ required: true, pattern: /^\S+@\S+$/i }}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    autoComplete='off'
                    label='Correo electronico'
                    placeholder='cliente@empresa.com'
                    error={!!errors.email}
                    helperText={errors.email && 'Correo inválido'}
                  />
                )}
              />
            </Grid>

            {/* Business Name */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <Controller
                name='businessName'
                control={control}
                rules={{ required: true }}
                render={({ field: { onChange, value, ...rest } }) => (
                  <CustomTextField
                    {...rest}
                    fullWidth
                    value={value}
                    autoComplete='off'
                    onChange={e => onChange(e.target.value.toUpperCase())}
                    label='Razón social'
                    placeholder='RAZÓN SOCIAL S.A. DE C.V.'
                    error={!!errors.businessName}
                    helperText={errors.businessName && 'Este campo es requerido'}
                  />
                )}
              />
            </Grid>

            {/* Phone */}
            <Grid size={{ xs: 12, sm: 6 }} style={{ marginTop: 15 }}>
              <FormControl fullWidth>
                <Controller
                  name='phone'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <MaskInput
                      maskOptions={PHONE_MASK_OPTIONS}
                      value={value}
                      size='small'
                      label='Telefono'
                      placeholder='(000) 000 0000'
                      onChange={onChange}
                      error={!!errors.phone}
                    />
                  )}
                />
                {errors.phone && (
                  <FormHelperText sx={{ color: 'error.main' }}>{'El campo telefono es obligatorio'}</FormHelperText>
                )}
              </FormControl>
            </Grid>

            {/* Tax Residence */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <Controller
                name='taxResidence'
                control={control}
                rules={{ required: true, minLength: 5 }}
                render={({ field: { onChange, value, ...rest } }) => (
                  <CustomTextField
                    {...rest}
                    fullWidth
                    value={value}
                    onChange={e => {
                      const val = e.target.value.replace(/\D/g, '')

                      if (val.length <= 5) onChange(val)
                    }}
                    label='Residencia fiscal'
                    autoComplete='off'
                    placeholder='CP'
                    error={!!errors.taxResidence}
                    helperText={errors.taxResidence && 'Este campo es requerido (min 5)'}
                  />
                )}
              />
            </Grid>

            {/* Fiscal Regime */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <Controller
                name='fiscalRegime'
                control={control}
                rules={{ required: true }}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    select
                    label='Regimen fiscal'
                    autoComplete='off'
                    placeholder='Selecciona el regimen'
                    error={!!errors.fiscalRegime}
                    helperText={errors.fiscalRegime && 'Este campo es requerido'}
                  >
                    {filterCatalogTaxRegime.map(option => (
                      <MenuItem key={option.catalogTaxRegimeId} value={option.clave}>
                        {option.clave + ' - ' + option.description}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />
            </Grid>

            {/* Use CFDI */}
            <Grid size={{ xs: 12 }}>
              <Controller
                name='useCFDI'
                control={control}
                rules={{ required: true }}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    select
                    label='Uso de CFDI'
                    autoComplete='off'
                    placeholder='Selecciona una opción'
                    error={!!errors.useCFDI}
                    helperText={errors.useCFDI && 'Este campo es requerido'}
                  >
                    {filterCatalogUseCFDI.map(option => (
                      <MenuItem key={option.catalogUseCfdiId} value={option.clave}>
                        {option.clave + ' - ' + option.description}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />
            </Grid>

            {/* Buttons */}
            <Grid size={{ xs: 12 }} className='flex justify-between'>
              <Button
                variant='tonal'
                color='secondary'
                onClick={handleCancel}
                disabled={loading}
                startIcon={<DirectionalIcon ltrIconClass='tabler-arrow-left' rtlIconClass='tabler-arrow-right' />}
              >
                Cancelar
              </Button>

              <LoadingButton
                variant='contained'
                type='submit'
                loading={loading}
                endIcon={<DirectionalIcon ltrIconClass='tabler-device-floppy' rtlIconClass='tabler-arrow-right' />}
              >
                Guardar
              </LoadingButton>
            </Grid>
          </Grid>
        </form>
      </div>
    </>
  )
}
