"use client";

import { useState } from "react";



import { useParams } from 'next/navigation'

import { Button, Link, Typography } from '@mui/material'

import { Controller, useForm } from 'react-hook-form'

import { sileo } from 'sileo'

import CustomTextField from '@core/components/mui/TextField'

import type { Locale } from '@configs/i18n'

import { getLocalizedUrl } from '@/utils/i18n'

import DirectionalIcon from '@components/DirectionalIcon'

import type { ForgotPasswordErrorType, ForgotPasswordStep2Props } from "@/interfaces/forgotPassword/forgotPassword";
import { validateCode } from "@/services/forgotPassword/forgot-paswword.service";
import Spinner from "@/components/spinner/Spinner";

export interface ValidateFormType {
  token: string
}


export const ForgotPasswordStep2 = ({ handleNext, setCode, email, memberId }: ForgotPasswordStep2Props) => {

  const [loading, setLoading] = useState<boolean>(false)
  const [errorState, setErrorState] = useState<ForgotPasswordErrorType | null>(null)

  // Hooks
  const { lang: locale } = useParams()

  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm<ValidateFormType>({
    defaultValues: {
      token: ''
    }
  })

  const onSubmit = (form: ValidateFormType) => {
    handleValidateEmail(form)
  }

  const handleValidateEmail = async (form: ValidateFormType) => {
    try {

      setLoading(true)

      const response = await validateCode(memberId, email, form.token)

      console.log(response);



      if (response) {
        sileo.error({ title: 'Error', description: 'Codigo invalido' })
        setLoading(false)
      } else {
        setLoading(false)
        setCode(form.token)
        handleNext()
      }

    } catch (error: any) {

      setLoading(false)

      if (error.status === 404) {
        sileo.error({ title: 'Error', description: error.message })
      }


    }
  }


  return (
    <>
      {loading && <Spinner />}
      <div className='flex flex-col gap-6 is-full sm:is-auto md:is-full sm:max-is-[400px] md:max-is-[unset] mbs-8 sm:mbs-11 md:mbs-0'>
        <div className='flex flex-col gap-1'>
          <Typography variant='h4'>Recuperar contraseña 🔒</Typography>
          <Typography>
            Escribe el código que enviamos al correo electrónico. (Si no encuentras el correo, revisa en tu bandeja de
            spam)
          </Typography>
        </div>
        <form noValidate autoComplete='off' onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-6'>
          <Controller
            name='token'
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <CustomTextField
                {...field}
                autoFocus
                fullWidth
                type='text'
                label='Codigo'
                placeholder='XXXXXX'
                onChange={e => {
                  field.onChange(e.target.value)

                  if (errorState !== null) {
                    setErrorState(null)
                  }
                }}
                {...((errors.token || errorState !== null) && {
                  error: true,
                  helperText: errors?.token?.message || errorState?.message[0]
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
              <span>Atrás para iniciar sesión</span>
            </Link>
          </Typography>
        </form>
      </div>
    </>
  );
};
