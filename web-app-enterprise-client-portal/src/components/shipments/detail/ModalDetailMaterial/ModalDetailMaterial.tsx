'use client'

import { Box, Dialog, DialogContent, Grid, IconButton, Typography } from '@mui/material'

import type { MaterialShipment } from '@/interfaces/shipment/Shipment'

// ============================================================
// Interfaces
// ============================================================

interface ModalDetailMaterialProps {
  openModal: boolean
  setOpenModal: (open: boolean) => void
  material: MaterialShipment
}

// ============================================================
// Componente
// ============================================================

export const ModalDetailMaterial = ({ openModal, setOpenModal, material }: ModalDetailMaterialProps) => {
  return (
    <Dialog open={openModal} maxWidth='sm' scroll='body' fullWidth>
      <DialogContent>
        <IconButton
          size='small'
          sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
          onClick={() => setOpenModal(false)}
        >
          <i className='tabler-x' />
        </IconButton>

        {/* Ícono + Título */}
        <Box sx={{ textAlign: 'center', mt: 2 }}>
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: 2,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'rgba(115, 103, 240, 0.14)',
              mb: 2
            }}
          >
            <i className='tabler-package' style={{ fontSize: 40, color: '#7367F0' }} />
          </Box>
          <Typography variant='h4'>{material.material}</Typography>
        </Box>

        {/* Dimensiones */}
        <Grid container spacing={2} sx={{ mt: 3 }}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography variant='h6'>Alto</Typography>
            <Typography>{material.high} cm</Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography variant='h6'>Ancho</Typography>
            <Typography>{material.width} cm</Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography variant='h6'>Largo</Typography>
            <Typography>{material.heigth} cm</Typography>
          </Grid>
        </Grid>

        {/* Peso */}
        <Grid container spacing={2} sx={{ mt: 3 }}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography variant='h6'>No. de piezas</Typography>
            <Typography>{material.piece}</Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography variant='h6'>Peso por pieza</Typography>
            <Typography>{material.weight} Kg</Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography variant='h6'>Peso total</Typography>
            <Typography>{material.piece * material.weight} Kg</Typography>
          </Grid>
        </Grid>

        {/* Descripción */}
        <Box sx={{ mt: 3 }}>
          <Typography variant='h6'>Descripción</Typography>
          <Typography>
            {material.description || 'No se encontró una descripción para este material'}
          </Typography>
        </Box>
      </DialogContent>
    </Dialog>
  )
}
