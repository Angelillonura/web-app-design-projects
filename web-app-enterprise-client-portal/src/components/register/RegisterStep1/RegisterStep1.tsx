"use client";

import { useState } from "react";

import { useParams } from "next/navigation";

import { Button, IconButton, InputAdornment, Link, Typography } from "@mui/material";

import { Controller, useForm } from 'react-hook-form';

import { sileo } from 'sileo';

import CustomTextField from "@/@core/components/mui/TextField";
import type { RegisterStep1Form, RegisterStep1Props } from "@/interfaces/register/Register";
import DirectionalIcon from "@/components/DirectionalIcon";
import type { Locale } from '@configs/i18n'
import { getLocalizedUrl } from '@/utils/i18n'
import { validateIfTheEmailExists } from "@/services/register/register.service";
import Spinner from "@/components/spinner/Spinner";



type ErrorType = {
  message: string[]
}

export const RegisterStep1 = ({ handleNext, setEmail, setPassword }: RegisterStep1Props) => {

  const [loading, setLoading] = useState<boolean>(false)
  const [isPasswordShown, setIsPasswordShown] = useState<boolean>(false)
  const [errorState, setErrorState] = useState<ErrorType | null>(null)

  // Hooks
  const { lang: locale } = useParams()

  const {
    control,
    handleSubmit,
    formState: { errors },

  } = useForm<RegisterStep1Form>({
    defaultValues: {
      email: '',
      password: ''
    }
  })

  const onSubmit = (form: RegisterStep1Form) => {
    handleValidateEmail(form)
  }

  const handleValidateEmail = async (form: RegisterStep1Form) => {
    setLoading(true)

    try {


      const response = await validateIfTheEmailExists(form.email.toLowerCase().trim());



      if (response !== '') {

        sileo.error({ title: 'Error', description: 'El correo ya se encuentra registrado en el sistema' })

        return;
      }

      setEmail(form.email.toLowerCase().trim())
      setPassword(form.password)
      handleNext()




    } catch (error) {
      console.log(error);
      sileo.error({ title: 'Error', description: 'Error al validar el correo' })
      setLoading(false);

    } finally {
      setLoading(false)
    }
  }

  const handleClickShowPassword = () => {
    setIsPasswordShown(!isPasswordShown)
  }


  return (
    <>
      {loading && <Spinner />}
      <div className='mbe-5'>
        <Typography variant='h4'>Credenciales</Typography>
      </div>

      <form noValidate autoComplete='off' onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-6'>
        <Controller
          name='email'
          control={control}
          rules={{ required: 'El correo es requerido' }}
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

        <Controller
          name='password'
          control={control}
          rules={{
            required: true,
            minLength: {
              value: 8,
              message: 'Minimo 8 caracteres'
            },
            pattern: {
              value: /^(?=.*[0-9])(?=.*[!@#$%^&*.,])[a-zA-Z0-9!@#$%^&*.,]+$/,
              message: "La contraseña debe contener al menos un número y un carácter especial"
            }
          }}
          render={({ field }) => (
            <CustomTextField
              {...field}
              fullWidth
              id='outlined-password'
              type={isPasswordShown ? 'text' : 'password'}
              label='Contraseña'
              placeholder='********'
              onChange={e => {
                field.onChange(e.target.value)

                if (errorState !== null) {
                  setErrorState(null)
                }
              }}
              {...((errors.password || errorState !== null) && {
                error: true,
                helperText: errors?.password?.message || errorState?.message[0]
              })}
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

    </>
  );
};
