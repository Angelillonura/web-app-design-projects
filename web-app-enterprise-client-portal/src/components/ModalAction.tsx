import React from 'react'

import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import IconButton from '@mui/material/IconButton'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { Box } from '@mui/material'

interface ModalProps {
  openModal: boolean
  setOpenModal: (value: boolean) => void
  onConfirm: () => void
}

const ModalAction = ({ openModal, setOpenModal, onConfirm }: ModalProps) => {
  return (
    <Dialog open={openModal} maxWidth='xs' scroll='body' fullWidth>
      <DialogContent sx={{ textAlign: 'center', pt: 6, pb: 2, px: 4 }}>
        {/* Botón de cerrar (X) */}
        <IconButton
          size='small'
          sx={{ position: 'absolute', right: '0.75rem', top: '0.75rem' }}
          onClick={() => setOpenModal(false)}
        >
          <i className='tabler-x' />
        </IconButton>

        {/* Icono de advertencia */}
        <Box
          sx={{
            width: 80,
            height: 80,
            mx: 'auto',
            mb: 3,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 152, 0, 0.12)'
          }}
        >
          <i className='tabler-alert-triangle' style={{ fontSize: 40, color: '#FF9800' }} />
        </Box>

        <Typography variant='h5' fontWeight={600}>
          ¿Estás seguro?
        </Typography>

        <Typography variant='body2' color='text.secondary' sx={{ mt: 1 }}>
          Una vez confirmada esta acción no se podrá revertir.
        </Typography>
      </DialogContent>

      <DialogActions sx={{ pb: 4, pt: 1, justifyContent: 'center', gap: 2 }}>
        <Button
          variant='tonal'
          color='secondary'
          onClick={() => setOpenModal(false)}
        >
          Cancelar
        </Button>
        <Button
          variant='contained'
          color='error'
          onClick={() => {
            onConfirm()
            setOpenModal(false)
          }}
        >
          Confirmar
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ModalAction
