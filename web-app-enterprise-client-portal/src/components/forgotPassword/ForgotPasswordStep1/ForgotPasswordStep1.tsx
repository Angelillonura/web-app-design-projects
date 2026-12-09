"use client";

import { useState } from "react";

import { useParams } from 'next/navigation'

import { Button, Link, Typography } from '@mui/material'


import { Controller, useForm } from 'react-hook-form'

import { type ForgotPasswordStep1Props } from "@/interfaces/forgotPassword/forgotPassword";

import CustomTextField from '@core/components/mui/TextField'

import type { Locale } from '@configs/i18n'

import { getLocalizedUrl } from '@/utils/i18n'

import DirectionalIcon from '@components/DirectionalIcon'
import { validateEmail } from "@/services/forgotPassword/forgot-paswword.service";
import Spinner from "@/components/spinner/Spinner";


type ErrorType = {
  message: string[]
}

export interface ValidateFormType {
  email: string
}


export const ForgotPasswordStep1 = ({ handleNext, setEmail, setMemberId }: ForgotPasswordStep1Props) => {

  const [loading, setLoading] = useState<boolean>(false)
  const [errorState, setErrorState] = useState<ErrorType | null>(null)

  // Hooks
  const { lang: locale } = useParams()

  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm<ValidateFormType>({
    defaultValues: {
      email: ''
    }
  })

  const onSubmit = (form: ValidateFormType) => {
    console.log(loading)
    handleValidateEmail(form)
  }

  const handleValidateEmail = async (form: ValidateFormType) => {
    setLoading(true)
    const response = await validateEmail(form.email)

    if (response) {
      setEmail(form.email)
      setMemberId(response.memberId)
      handleNext()
    }

    setLoading(false)
  }

  return (
    <>
      {loading && <Spinner />}
      <div className='flex flex-col gap-6 is-full sm:is-auto md:is-full sm:max-is-[400px] md:max-is-[unset] mbs-8 sm:mbs-11 md:mbs-0'>
        <div className='flex flex-col gap-1'>
          <Typography variant='h4'>Olvidaste tu Contraseña 🔒</Typography>
          <Typography>
            Ingresa tu correo electrónico y te enviaremos instrucciones para restablecer tu contraseña
          </Typography>
        </div>

        <form noValidate autoComplete='off' onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-6'>
          <Controller
            name='email'
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <CustomTextField
                {...field}
                autoFocus
                fullWidth
                type='email'
                label='Correo electronico'
                placeholder='example@gmail.com'
                onChange={e => {
                  field.onChange(e.target.value)

                  if (errorState !== null) {
                    setErrorState(null)
                  }
                }}
                {...((errors.email || errorState !== null) && {
                  error: true,
                  helperText: errors?.email?.message || errorState?.message[0]
                })}
              />
            )}
          />

          <Button fullWidth variant='contained' type='submit'>
            Validar
          </Button>

          <Typography className='flex justify-center items-center' color='primary'>
            <Link href={getLocalizedUrl('/login', locale as Locale)} className='flex items-center gap-1.5'>
              <DirectionalIcon
                ltrIconClass='tabler-chevron-left'
                rtlIconClass='tabler-chevron-right'
                className='text-xl'
              />
              <span>volver a inicio sesión</span>
            </Link>
          </Typography>
        </form>

      </div>
    </>

  );
};
