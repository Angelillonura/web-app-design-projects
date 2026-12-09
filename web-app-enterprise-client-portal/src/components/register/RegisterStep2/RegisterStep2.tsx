"use client";

import { useState } from "react";

import { useParams, useSearchParams, useRouter } from "next/navigation";



import { Button, Link, Typography } from "@mui/material";

import { Controller, useForm } from 'react-hook-form';
import { sileo } from 'sileo';

import Spinner from "@/components/spinner/Spinner";
import type { ClientUserDTO, IRegisterStep2, RegisterStep2Form } from "@/interfaces/register/Register";

import DirectionalIcon from "@/components/DirectionalIcon";

import type { Locale } from '@configs/i18n'

import { getLocalizedUrl } from '@/utils/i18n';
import CustomTextField from "@/@core/components/mui/TextField";
import MaskInput from "@/components/maskinput/MaskInput";


import { registerClientUser } from "@/services/register/register.service";

type ErrorType = {
  message: string[]
}

export const RegisterStep2 = ({ handlePrev, email, password }: IRegisterStep2) => {

  const [loading, setLoading] = useState<boolean>(false)
  const [errorState, setErrorState] = useState<ErrorType | null>(null)

  // Hooks
  const { lang: locale } = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()

  const {
    control,
    handleSubmit,
    formState: { errors },

  } = useForm<RegisterStep2Form>({
    defaultValues: {
      firstName: '',
      lastName: '',
      phone: ''
    }
  })

  const onSubmit = async (form: RegisterStep2Form) => {
    setLoading(true)

    try {

      const request: ClientUserDTO = {
        username: email,
        password: password,
        firstName: form.firstName,
        lastName: form.lastName,
        phone: form.phone
      }

      const response = await registerClientUser(request);

      if (response.memberId) {
        sileo.success({ title: 'Éxito', description: 'Se ha registrado el cliente correctamente, se ha enviado un correo al email registrado para activar la cuenta' })

        const redirectURL = searchParams.get('redirectTo') ?? '/'

        router.push(getLocalizedUrl(redirectURL, locale as Locale))
      } else
        sileo.error({ title: 'Error', description: 'Ocurrió un error al registrar el cliente, por favor intenta de nuevo más tarde' })



    } catch (error) {
      console.log(error);
      sileo.error({ title: 'Error', description: 'Ocurrió un error al registrar el cliente, por favor intenta de nuevo más tarde' })

    } finally {

      setLoading(false)
    }
  }

  return (
    <>
      {loading && <Spinner />}
      <form noValidate autoComplete='off' onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-6'>

        {/* Nombre */}
        <Controller
          name='firstName'
          control={control}
          rules={{ required: 'El nombre es requerido' }}
          render={({ field }) => (
            <CustomTextField
              {...field}
              autoFocus
              fullWidth
              type='text'
              label='Nombre'
              placeholder='Juan'
              onChange={e => {
                field.onChange(e.target.value)

                if (errorState !== null) {
                  setErrorState(null)
                }
              }}
              {...((errors.firstName || errorState !== null) && {
                error: true,
                helperText: errors?.firstName?.message || errorState?.message[0]
              })}
            />
          )}
        />

        {/* Apellido */}
        <Controller
          name='lastName'
          control={control}
          rules={{ required: 'El apellido es requerido' }}
          render={({ field }) => (
            <CustomTextField
              {...field}
              fullWidth
              type='text'
              label='Apellido'
              placeholder='Pérez'
              onChange={e => {
                field.onChange(e.target.value)

                if (errorState !== null) {
                  setErrorState(null)
                }
              }}
              {...((errors.lastName || errorState !== null) && {
                error: true,
                helperText: errors?.lastName?.message || errorState?.message[0]
              })}
            />
          )}
        />

        {/* Teléfono */}
        <Controller
          name='phone'
          control={control}
          rules={{ required: 'El teléfono es requerido' }}
          render={({ field }) => (
            <MaskInput
              maskOptions={{ mask: '(000) 000 0000' }}
              value={field.value || ''}
              label='Telefono'
              placeholder='(000) 000 0000'
              size='small'
              onChange={(value: string) => {
                field.onChange(value)

                if (errorState !== null) {
                  setErrorState(null)
                }
              }}
              onBlur={field.onBlur}
              error={Boolean(errors.phone || errorState !== null)}
              helperText={
                errors?.phone?.message ||
                errorState?.message[0]
              }
            />
          )}
        />


        <div className='flex flex-col sm:flex-row gap-3'>
          <Button
            variant='tonal'
            color='secondary'
            onClick={handlePrev}
            disabled={loading}
            startIcon={
              <DirectionalIcon
                ltrIconClass='tabler-arrow-left'
                rtlIconClass='tabler-arrow-right'
              />
            }
            fullWidth
          >
            Regresar
          </Button>

          <Button
            fullWidth
            variant='contained'
            type='submit'
            disabled={loading}
          >
            Validar
          </Button>
        </div>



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

    </>
  );
};
