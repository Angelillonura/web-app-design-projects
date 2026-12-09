import React from 'react'

import { Dialog, DialogContent, DialogTitle, Typography, IconButton } from '@mui/material'

import { ClientCompanyStatusEnum, DefaultClientCompanyModal, ModalTypeEnum } from '@/interfaces/common/Companies'
import type { ClientCompanyModalOBJ } from '@/interfaces/common/Companies'

import { ClientCompanyAffiliationScreen } from '../../screens/ClientCompanyAffiliationScreen'

/**
 * ClientCompaniesModal - Modal wrapper for company affiliation
 * Handles two types:
 * - DETAIL: Shows status message for affiliation request
 * - FORM: Shows affiliation stepper form
 */
export const ClientCompaniesModal = ({ 
  modalOptions, 
  setmodalOptions, 
  setrefresh 
}: ClientCompanyModalOBJ) => {
  
  const resolveTextToStatus = () => {
    if (modalOptions.status === ClientCompanyStatusEnum.ACTIVE)
      return (
        <Typography>
          Nos complace comunicarte que tu solicitud de afiliación ha sido aceptada con éxito. Ahora podrás asignarle
          órdenes de trabajo a esta empresa.
        </Typography>
      )
    if (modalOptions.status === ClientCompanyStatusEnum.PENDING)
      return (
        <Typography>
          Se ha enviado una solicitud de afiliación, la cual está pendiente de ser aprobada.
        </Typography>
      )
    if (modalOptions.status === ClientCompanyStatusEnum.REFUSED)
      return (
        <Typography>
          Lamentamos comunicarte que la empresa rechazó tu solicitud de afiliación.
        </Typography>
      )
  }

  const handleClose = () => {
    setmodalOptions(DefaultClientCompanyModal)
  }

  return (
    <Dialog 
      open={modalOptions.viewModal} 
      maxWidth='sm' 
      disableEscapeKeyDown 
      scroll='body' 
      fullWidth
      onClose={handleClose}
    >
      <DialogTitle>
        {modalOptions.type === ModalTypeEnum.DETAIL ? 'Detalle de la solicitud' : 'Solicitud de afiliación'}
      </DialogTitle>

      <DialogContent>
        <IconButton
          size='small'
          sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
          onClick={handleClose}
        >
          <i className='tabler-x' />
        </IconButton>

        {modalOptions.type === ModalTypeEnum.DETAIL && resolveTextToStatus()}

        {modalOptions.type === ModalTypeEnum.FORM && (
          <ClientCompanyAffiliationScreen 
            setrefresh={setrefresh} 
            setmodalOptions={setmodalOptions} 
          />
        )}
      </DialogContent>
    </Dialog>
  )
}
