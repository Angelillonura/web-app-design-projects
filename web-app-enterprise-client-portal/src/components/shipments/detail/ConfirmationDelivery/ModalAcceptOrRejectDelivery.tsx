'use client'

import { useCallback, useRef, useState } from 'react'

import { Box, Button, Dialog, DialogContent, IconButton, Typography } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { Controller, useForm } from 'react-hook-form'
import { sileo } from 'sileo'
import SignaturePad from 'react-signature-pad-wrapper'

import CustomTextField from '@core/components/mui/TextField'
import DirectionalIcon from '@/components/DirectionalIcon'
import Spinner from '@/components/spinner/Spinner'
import { convertBase64ToBlob } from '@/@core/utils/UtilitiesCmp'
import { sendDeliveryConfirmation } from '@/services/shipment/shipment.service'
import { ShipmentDeliveryStatus } from '@/interfaces/shipment'
import type {
  ModalAcceptOrRejectDeliveryProps,
  IConfirmationDeliveryForm
} from '@/interfaces/shipment'

// ============================================================
// Componente
// ============================================================

export const ModalAcceptOrRejectDelivery = ({
                                              openModal,
                                              setOpenModal,
                                              decision,
                                              shipmentId,
                                              setRefresh
                                            }: ModalAcceptOrRejectDeliveryProps) => {
  const signaturePadRef = useRef<SignaturePad | null>(null)
  const [loading, setLoading] = useState(false)

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm<IConfirmationDeliveryForm>({
    defaultValues: { name: '', errorReport: '' },
    mode: 'onBlur'
  })

  // ============================================================
  // Handlers
  // ============================================================

  const clearSignature = useCallback(() => {
    signaturePadRef.current?.clear()
  }, [])

  const closeModal = useCallback(() => {
    setValue('name', '')
    setValue('errorReport', '')
    clearSignature()
    setRefresh(true)
    setOpenModal(false)
  }, [setValue, clearSignature, setRefresh, setOpenModal])

  const onSubmit = useCallback(
    async (data: IConfirmationDeliveryForm) => {
      if (signaturePadRef.current?.isEmpty()) {
        sileo.error({ title: 'Error con los datos' , description: 'Es necesario ingresar los datos solicitados y dibujar una firma'})

        return
      }

      setLoading(true)

      try {
        const formData = new FormData()

        formData.append('nameReceptor', data.name)
        formData.append(
          'ink',
          convertBase64ToBlob(signaturePadRef.current!.toDataURL()),
          'firma.jpg'
        )
        formData.append('shipment', shipmentId)
        formData.append('description', data.errorReport)
        formData.append(
          'shipmentDeliveryStatus',
          decision === 'accept' ? ShipmentDeliveryStatus.ACCORDANCE : ShipmentDeliveryStatus.REFUSED
        )

        const response = await sendDeliveryConfirmation(formData)

        if (response.status !== 200) {
          sileo.error({title: 'Ha ocurrido un error' ,  description: 'Error al guardar la confirmación de la entrega'})
        } else {
          sileo.success({title: 'Entrega realizada' , description: 'La confirmación de la entrega ha sido guardada correctamente'})
          closeModal()
        }
      } catch {
        sileo.error({title: 'Ha ocurrido un error'  , description:'Error al guardar la confirmación de la entrega'})
      } finally {
        setLoading(false)
      }
    },
    [shipmentId, decision, closeModal]
  )

  // ============================================================
  // Render
  // ============================================================

  const isReject = decision === 'reject'

  return (
    <>
      {loading && <Spinner />}

      <Dialog open={openModal} maxWidth='sm' scroll='body' fullWidth>
        <DialogContent>
          <IconButton
            size='small'
            sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
            onClick={closeModal}
          >
            <i className='tabler-x' />
          </IconButton>

          <Typography variant='h4' sx={{ mt: 2 }}>
            {isReject ? 'Rechazar' : 'Aceptar'} entrega de material
          </Typography>

          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Nombre */}
            <Box sx={{ mt: 3 }}>
              <Controller
                name='name'
                control={control}
                rules={{ required: true }}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    autoComplete='off'
                    label='Nombre completo'
                    placeholder='Juan Pérez'
                    {...(errors.name && { error: true, helperText: 'Este campo es requerido' })}
                  />
                )}
              />
            </Box>

            {/* Reporte de error (solo para rechazo) */}
            {isReject && (
              <Box sx={{ mt: 3 }}>
                <Controller
                  name='errorReport'
                  control={control}
                  rules={{ required: isReject }}
                  render={({ field }) => (
                    <CustomTextField
                      {...field}
                      fullWidth
                      autoComplete='off'
                      label='Reportar problema con la entrega'
                      rows={3}
                      multiline
                      placeholder='Describe el error en la entrega de la carga'
                      {...(errors.errorReport && { error: true, helperText: 'Este campo es requerido' })}
                    />
                  )}
                />
              </Box>
            )}

            {/* Firma */}
            <Box sx={{ mt: 3 }}>
              <Typography>Dibuja tu firma</Typography>
              <SignaturePad
                ref={signaturePadRef}
                options={{
                  penColor: 'rgb(0, 0, 0)',
                  backgroundColor: 'rgb(141, 141, 141)',
                  minWidth: 2,
                  maxWidth: 4
                }}
              />
              <Button
                onClick={clearSignature}
                variant='outlined'
                color='info'
                size='small'
                endIcon={<DirectionalIcon ltrIconClass='tabler-trash' rtlIconClass='tabler-arrow-left' />}
              >
                Limpiar
              </Button>
            </Box>

            {/* Botones */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
              <Button
                onClick={closeModal}
                variant='tonal'
                color='secondary'
                startIcon={<DirectionalIcon ltrIconClass='tabler-x' rtlIconClass='tabler-arrow-right' />}
              >
                Cancelar
              </Button>
              <LoadingButton
                variant='contained'
                type='submit'
                loading={loading}
                endIcon={<DirectionalIcon ltrIconClass='tabler-arrow-right' rtlIconClass='tabler-arrow-left' />}
              >
                Guardar
              </LoadingButton>
            </Box>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
