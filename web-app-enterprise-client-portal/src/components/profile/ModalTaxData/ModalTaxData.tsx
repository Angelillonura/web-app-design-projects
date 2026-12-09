import React from 'react'

import { Dialog, DialogContent, DialogTitle, IconButton } from '@mui/material'

import { TaxDataForm } from '@components/profile/TaxDataForm'
import type { IModalTaxData } from '@/interfaces/profile/TaxData'

export const ModalTaxData = ({ openModal, setOpenModal, client, setRefresh }: IModalTaxData) => {
  const handleClose = () => {
    setOpenModal(false)
  }

  return (
    <Dialog
      open={openModal}
      onClose={handleClose}
      maxWidth='md'
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          p: 2
        }
      }}
    >
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 2 }}>
        Datos Fiscales
        <IconButton
          aria-label='cerrar'
          onClick={handleClose}
          sx={{
            color: theme => theme.palette.grey[500]
          }}
        >
          <i className='tabler-x' />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <TaxDataForm client={client} setOpenModal={setOpenModal} setRefresh={setRefresh} />
      </DialogContent>
    </Dialog>
  )
}
