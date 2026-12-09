"use client";

import React, { useState } from "react";

import { useParams } from 'next/navigation'

import { Controller, useForm } from 'react-hook-form'

import { Button, IconButton, InputAdornment, Link, Typography, CircularProgress } from '@mui/material'

import { sileo } from 'sileo'

import type { ForgotPasswordErrorType, ForgotPasswordStep3Props } from "@/interfaces/forgotPassword/forgotPassword";

import Spinner from "@/components/spinner/Spinner";

import CustomTextField from '@core/components/mui/TextField'

import type { Locale } from '@configs/i18n'

import DirectionalIcon from '@components/DirectionalIcon'

import { getLocalizedUrl } from '@/utils/i18n'
import { resetPassword } from "@/services/forgotPassword/forgot-paswword.service";


export interface ValidateFormType {
  password: string
  confirmPassword: string
}

export const ForgotPasswordStep3 = ({ handleNext, memberId, code }: ForgotPasswordStep3Props) => {

  const [loading, setLoading] = useState<boolean>(false)
  const [errorState, setErrorState] = useState<ForgotPasswordErrorType | null>(null)
  const [isPasswordShown, setIsPasswordShown] = useState<boolean>(false)
  const [isConfirmPasswordShown, setIsConfirmPasswordShown] = useState<boolean>(false)

  // Hooks
  const { lang: locale } = useParams()

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm<ValidateFormType>({
    defaultValues: {
      password: '',
      confirmPassword: ''
    }
  })

  const onSubmit = (form: ValidateFormType) => {
    handleValidateEmail(form)
  }

  const handleClickShowPassword = () => {
    setIsPasswordShown(!isPasswordShown)
  }

  const handleClickShowConfirmPassword = () => {
    setIsConfirmPasswordShown(!isConfirmPasswordShown)
  }

  const handleValidateEmail = async (form: ValidateFormType) => {
    setLoading(true)

    const response = await resetPassword(memberId, code, form.password)

    if (response) {
      sileo.error({ title: 'Error', description: 'Código inválido' })
      setLoading(false)
    } else {
      sileo.success({ title: 'Éxito', description: 'Cambio de clave exitoso' })
      setLoading(false)
      handleNext()
    }
  }

  const password = React.useRef({})

  password.current = watch('password', '')



  return (
    <>
      {loading && <Spinner />}
      <div className='flex flex-col gap-6 is-full sm:is-auto md:is-full sm:max-is-[400px] md:max-is-[unset] mbs-8 sm:mbs-11 md:mbs-0'>
        <div className='flex flex-col gap-1'>
          <Typography variant='h4'>Restablecer la Contraseña 🔒</Typography>
          <Typography>Su nueva contraseña debe ser diferente de las contraseñas utilizadas anteriormente</Typography>
        </div>
        <form noValidate autoComplete='off' onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-6'>
          <Controller
            name='password'
            control={control}
            rules={{
              required: 'Este campo es requerido',
              minLength: {
                value: 8,
                message: 'La contraseña debe tener al menos 8 caracteres'
              },
              validate: value =>
                /^(?=.*[0-9])(?=.*[!@#$%^&*.,])[a-zA-Z0-9!@#$%^&*.,]+$/.test(value) ||
                'La contraseña debe contener al menos un número y un carácter especial'
            }}
            render={({ field }) => (
              <CustomTextField
                fullWidth
                {...field}
                label='Contraseña'
                placeholder='············'
                id='login-password'
                type={isPasswordShown ? 'text' : 'password'}
                onChange={e => {
                  field.onChange(e.target.value)

                  if (errorState !== null) {
                    setErrorState(null)
                  }
                }}
                error={!!errors.password}
                helperText={errors.password ? errors.password.message : ''}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position='end'>
                      <IconButton
                        edge='end'
                        onClick={handleClickShowPassword}
                        onMouseDown={e => e.preventDefault()}
                        aria-label='toggle password visibility'
                      >
                        <i className={isPasswordShown ? 'tabler-eye-off' : 'tabler-eye'} />
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
            )}
          />

          <Controller
            name='confirmPassword'
            control={control}
            rules={{
              required: 'Este campo es requerido',
              minLength: {
                value: 8,
                message: 'La contraseña debe tener al menos 8 caracteres'
              },
              validate: value => value === password.current || 'Las contraseñas no coinciden'
            }}
            render={({ field }) => (
              <CustomTextField
                fullWidth
                {...field}
                label='Confirma la contraseña'
                placeholder='············'
                id='outlined-confirm-password'
                type={isConfirmPasswordShown ? 'text' : 'password'}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword ? errors.confirmPassword.message : ''}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position='end'>
                      <IconButton
                        edge='end'
                        onClick={handleClickShowConfirmPassword}
                        onMouseDown={e => e.preventDefault()}
                        aria-label='toggle confirm password visibility'
                      >
                        <i className={isConfirmPasswordShown ? 'tabler-eye-off' : 'tabler-eye'} />
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
            )}
          />

          <Button fullWidth variant='contained' type='submit' disabled={loading}>
            {loading ? <CircularProgress size={24} /> : 'Establecer nueva contraseña'}
          </Button>

          <Typography className='flex justify-center items-center' color='primary'>
            <Link href={getLocalizedUrl('/login', locale as Locale)} className='flex items-center gap-1.5'>
              <DirectionalIcon
                ltrIconClass='tabler-chevron-left'
                rtlIconClass='tabler-chevron-right'
                className='text-xl'
              />
              <span>Atrás para iniciar sesión</span>
            </Link>
          </Typography>
        </form>
      </div>
    </>
  );
};
