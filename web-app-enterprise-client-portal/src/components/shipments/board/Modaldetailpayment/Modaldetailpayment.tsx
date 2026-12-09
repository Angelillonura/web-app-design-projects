'use client'

import { useCallback, useEffect, useState } from 'react'

import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, IconButton, Typography } from '@mui/material'
import { sileo } from 'sileo'

import { getSingleShipment } from '@/services/shipment/shipment.service'
import { formatNumber } from '@/@core/utils/UtilitiesCmp'

import type { ModalDetailPaymentProps, IPaymentData } from '@/interfaces/shipment/KanbanBoard'

// ============================================================
// Constantes de estilo
// ============================================================

const INFO_LABEL_SX = { fontWeight: 600, color: 'primary.main', fontSize: '0.8rem', mb: 0.5 } as const

// ============================================================
// Componente
// ============================================================

export const ModalDetailPayment = ({ openModal, setOpenModal, shipmentId }: ModalDetailPaymentProps) => {
  const [paymentData, setPaymentData] = useState<IPaymentData>({
    amount: 0,
    clabe: '',
    shipmentReference: ''
  })

  const fetchPaymentData = useCallback(async () => {
    try {
      const response = await getSingleShipment(shipmentId)

      if ((response as { error?: boolean }).error) {
        sileo.error({ title: 'Error', description: 'Error al recuperar el detalle de la orden de pago' })
      } else {
        setPaymentData((response as { paymentData: IPaymentData }).paymentData)
      }
    } catch {
      sileo.error({ title: 'Error', description: 'Error al recuperar el detalle de la orden de pago' })
    }
  }, [shipmentId])

  useEffect(() => {
    if (openModal) fetchPaymentData()
  }, [openModal, fetchPaymentData])

  return (
    <Dialog open={openModal} maxWidth='sm' scroll='body' fullWidth>
      <DialogTitle component='div' sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        Datos para generar el pago
        <IconButton size='small' onClick={() => setOpenModal(false)}>
          <i className='tabler-x' />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <Typography variant='body2' color='text.secondary' sx={{ mb: 3 }}>
          A continuación te proporcionamos los datos requeridos para hacer el pago por la orden de trabajo seleccionada.
        </Typography>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box>
              <Typography sx={INFO_LABEL_SX}>Cuenta CLABE</Typography>
              <Typography variant='body1' fontFamily='monospace'>{paymentData.clabe}</Typography>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box>
              <Typography sx={INFO_LABEL_SX}>Monto</Typography>
              <Typography variant='body1' fontWeight={600}>$ {formatNumber(paymentData.amount)} MXN</Typography>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box>
              <Typography sx={INFO_LABEL_SX}>Referencia</Typography>
              <Typography variant='body1' fontFamily='monospace'>{paymentData.shipmentReference}</Typography>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box>
              <Typography sx={INFO_LABEL_SX}>Banco</Typography>
              <Typography variant='body1'>Monex</Typography>
            </Box>
          </Grid>
        </Grid>

        <Typography variant='body2' color='text.secondary' sx={{ mt: 3 }}>
          Una vez realizado el pago, en cuestión de minutos recibirás vía correo electrónico el complemento
          de pago y la compañía será notificada para poderle dar seguimiento a tu orden.
        </Typography>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button variant='contained' onClick={() => setOpenModal(false)}>
          Aceptar
        </Button>
      </DialogActions>
    </Dialog>
  )
}

// export default ModalDetailPayment
