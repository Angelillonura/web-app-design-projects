'use client'

import React, { useState } from 'react'

import { Grid, Typography } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { Controller, useForm } from 'react-hook-form'
import { sileo } from 'sileo'

import CustomTextField from '@core/components/mui/TextField'
import Spinner from '@/components/spinner/Spinner'

import { searchCompanyByCode } from '@/services/companies/companies.service'
import type { IAfiliationStep1 } from '@/interfaces/common/Companies'

interface Step1Form {
  code: string
}

/**
 * Step1 - Company code validation step
 * Validates 6-character company code and searches for the company
 */
export const Step1 = ({ handleNext, setCompanyRequest }: IAfiliationStep1) => {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm<Step1Form>({
    defaultValues: {
      code: ''
    },
    mode: 'onBlur'
  })

  const handleToUppercase = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue('code', event.target.value.toUpperCase())
  }

  const onSubmit = async (form: Step1Form) => {
    setLoading(true)

    try {
      const response = await searchCompanyByCode(form.code)

      if (response.hasSendRequest) {
        sileo.error({ title: 'Error', description: 'Ya se ha enviado una petición de afiliación para esta compañía' })
      } else {
        setCompanyRequest(response)
        handleNext()
      }
    } catch (err) {
      console.error('Error searching company:', err)
      sileo.error({ title: 'Error', description: 'No se encontró la compañía con el código ingresado' })
      setError(err instanceof Error ? err.message : 'Error al buscar la compañía')
    } finally {
      setLoading(false)
    }
  }

  // Estados de error
  if (error) {
    throw error;
  }

  return (
    <div className='mbe-5'>
      {loading && <Spinner />}
      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={3} sx={{ marginTop: 1 }}>
          <Grid size={{ xs: 12 }}>
            <Typography>
              Por favor ingresa el código de la compañía a la que deseas afiliarte. Este código debe constar de 6 caracteres.
            </Typography>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Controller
              name='code'
              control={control}
              rules={{
                required: 'Este campo es requerido',
                minLength: {
                  value: 6,
                  message: 'No se permiten menos de 6 caracteres'
                },
                maxLength: {
                  value: 6,
                  message: 'No se permiten más de 6 caracteres'
                },
                pattern: {
                  value: /^[A-Z\d]*$/,
                  message: 'Por favor, ingrese solo letras mayúsculas o dígitos'
                }
              }}
              render={({ field: { value, ...rest } }) => (
                <CustomTextField
                  {...rest}
                  fullWidth
                  autoComplete='off'
                  value={value}
                  onChange={handleToUppercase}
                  label='Código de compañía'
                  placeholder='EKRA01'
                  error={!!errors.code}
                  helperText={errors.code?.message}
                />
              )}
            />
          </Grid>

          <Grid size={{ xs: 12 }} className='flex justify-end'>
            <LoadingButton
              variant='contained'
              type='submit'
              loading={loading}
            >
              Validar
            </LoadingButton>
          </Grid>
        </Grid>
      </form>
    </div>
  )
}
