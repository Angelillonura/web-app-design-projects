'use client'

import React, { useState } from 'react'

import { Grid, Typography, Dialog, DialogContent, DialogTitle, IconButton, Button } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { sileo } from 'sileo'

import DirectionalIcon from '@components/DirectionalIcon'
import Spinner from '@/components/spinner/Spinner'
import CustomAvatar from '@core/components/mui/Avatar'

import { sendRequestToAffiliateCompany } from '@/services/companies/companies.service'
import type { IAfiliationStep2, ClientCompanyDTO } from '@/interfaces/common/Companies'
import { DefaultClientCompanyModal, ClientCompanyStatusEnum } from '@/interfaces/common/Companies'

/**
 * Step2 - Company preview and confirmation step
 * Displays company details and allows user to confirm affiliation request
 */
export const Step2 = ({
  handlePrev,
  companyRequest,
  setrefresh,
  setmodalOptions
}: IAfiliationStep2) => {
  const [openModal, setOpenModal] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const handleSendRequest = async () => {
    setLoading(true)

    const dto: ClientCompanyDTO = {
      companyId: companyRequest.companyId,
      status: ClientCompanyStatusEnum.PENDING
    }

    try {
      await sendRequestToAffiliateCompany(dto)

      sileo.success({ title: 'Éxito', description: 'Se ha enviado la solicitud de afiliación correctamente' })
      setOpenModal(false)
      setrefresh(true)
      setmodalOptions(DefaultClientCompanyModal)
    } catch (err) {
      console.error('Error sending affiliation request:', err)
      sileo.error({ title: 'Error', description: 'Se ha producido un error al enviar la solicitud de afiliación' })
      setError(err instanceof Error ? err.message : 'Error al enviar la solicitud de afiliación')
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

      <Grid container spacing={3}>
        <Grid size={{ xs: 12 }} className='text-center'>
          {companyRequest.commerceLogo ? (
            <CustomAvatar
              src={companyRequest.commerceLogo}
              size={100}
              sx={{ margin: '0 auto' }}
            />
          ) : (
            <CustomAvatar
              skin='light'
              size={100}
              sx={{ margin: '0 auto' }}
            >
              <i className='tabler-building text-5xl' />
            </CustomAvatar>
          )}

          <Typography variant='h4' sx={{ mt: 3 }}>
            {companyRequest.commerceName}
          </Typography>
          <Typography color='text.secondary'>
            {companyRequest.companyCode}
          </Typography>
          {companyRequest.legalName && (
            <Typography variant='body2' color='text.secondary' sx={{ mt: 1 }}>
              {companyRequest.legalName}
            </Typography>
          )}
        </Grid>

        <Grid size={{ xs: 12 }} className='flex justify-between' sx={{ mt: 3 }}>
          <Button
            variant='tonal'
            color='secondary'
            onClick={handlePrev}
            startIcon={<DirectionalIcon ltrIconClass='tabler-arrow-left' rtlIconClass='tabler-arrow-right' />}
          >
            Regresar
          </Button>

          <Button
            variant='contained'
            onClick={() => setOpenModal(true)}
          >
            Enviar solicitud
          </Button>
        </Grid>
      </Grid>

      {/* Confirmation Modal */}
      <Dialog
        open={openModal}
        maxWidth='sm'
        disableEscapeKeyDown
        scroll='body'
        fullWidth
      >
        <DialogTitle>Enviar solicitud de afiliación</DialogTitle>

        <DialogContent>
          <IconButton
            size='small'
            sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
            onClick={() => setOpenModal(false)}
          >
            <i className='tabler-x' />
          </IconButton>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12 }}>
              <Typography>
                Se enviará la solicitud de afiliación a la empresa <strong>{companyRequest.commerceName}</strong>
              </Typography>

              <Typography sx={{ marginTop: 3 }}>
                Si la empresa acepta la solicitud podrás asignarle órdenes de trabajo desde este portal.
              </Typography>
            </Grid>

            <Grid size={{ xs: 12 }} className='flex justify-end gap-3'>
              <Button
                variant='tonal'
                color='secondary'
                onClick={() => setOpenModal(false)}
                disabled={loading}
              >
                Cancelar
              </Button>

              <LoadingButton
                variant='contained'
                loading={loading}
                onClick={handleSendRequest}
              >
                Enviar
              </LoadingButton>
            </Grid>
          </Grid>
        </DialogContent>
      </Dialog>
    </div>
  )
}
