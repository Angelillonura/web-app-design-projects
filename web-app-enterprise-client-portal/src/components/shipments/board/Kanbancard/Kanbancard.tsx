'use client'

import { useCallback, useState } from 'react'

import { useRouter, useParams } from 'next/navigation'

import dayjs from 'dayjs'

import { Box, Card, CardContent, IconButton, Tooltip, Typography } from '@mui/material'
import Chip from '@mui/material/Chip'
import Button from '@mui/material/Button'

import type { Locale } from '@configs/i18n'
import { getLocalizedUrl } from '@/utils/i18n'
import { formatNumber, shortenText } from '@/@core/utils/UtilitiesCmp'


import type { KanbanCardProps } from '@/interfaces/shipment/KanbanBoard'
import {ModalDetailPayment} from "@components/shipments";

// ============================================================
// Componente
// ============================================================

export const KanbanCard = ({ shipment, accentColor }: KanbanCardProps) => {
  const router = useRouter()
  const { lang: locale } = useParams()

  const [openModalPayment, setOpenModalPayment] = useState(false)

  const handleNavigate = useCallback(() => {
    router.push(getLocalizedUrl(`/shipments/shipment-detail/${shipment.shipmentId}`, locale as Locale))
  }, [router, shipment.shipmentId, locale])

  const handleEditNavigate = useCallback(() => {
    router.push(getLocalizedUrl(`/shipments/edit-shipment/${shipment.shipmentId}`, locale as Locale))
  }, [router, shipment.shipmentId, locale])

  return (
    <>
      <Card
        variant='outlined'
        sx={{
          borderLeft: `3px solid ${accentColor}`,
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          '&:hover': {
            boxShadow: 4,
            transform: 'translateY(-1px)'
          }
        }}
        onClick={handleNavigate}
      >
        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
          {/* Top: amount chip + menu */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
            <Chip
              label={`$ ${formatNumber(shipment.suggestedCost)} MXN`}
              size='small'
              sx={{
                fontWeight: 600,
                fontSize: '0.75rem',
                backgroundColor: `${accentColor}14`,
                color: accentColor,
                borderRadius: 1
              }}
            />
            {shipment.description && (
              <Tooltip title={shipment.description} arrow>
                <IconButton size='small' sx={{ p: 0.5 }} onClick={e => e.stopPropagation()}>
                  <i className='tabler-message-circle' style={{ fontSize: 16, color: '#9e9e9e' }} />
                </IconButton>
              </Tooltip>
            )}
          </Box>

          {/* Material name */}
          <Tooltip title={shipment.material}>
            <Typography variant='subtitle2' fontWeight={600} sx={{ mb: 1.5, lineHeight: 1.3 }}>
              {shortenText(shipment.material, 30)}
            </Typography>
          </Tooltip>

          {/* Info row: reference + date */}
          <Box sx={{ display: 'flex', gap: 2, mb: 1.5 }}>
            {shipment.paymentReference && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <i className='tabler-hash' style={{ fontSize: 14, color: '#9e9e9e' }} />
                <Typography variant='caption' color='text.secondary'>
                  {shipment.paymentReference}
                </Typography>
              </Box>
            )}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <i className='tabler-calendar' style={{ fontSize: 14, color: '#9e9e9e' }} />
              <Typography variant='caption' color='text.secondary'>
                {dayjs(shipment.shipmentDateStart).format('DD/MM/YYYY')}
              </Typography>
            </Box>
          </Box>

          {/* Action buttons */}
          <Box
            sx={{ display: 'flex', gap: 1 }}
            onClick={e => e.stopPropagation()}
          >
            {/* Payment button */}
            {!shipment.paymentReceived && shipment.shipmentEstatus === 'APROBADO' && (
              <Button
                fullWidth
                size='small'
                variant='contained'
                color='success'
                sx={{ fontSize: '0.7rem', py: 0.5 }}
                startIcon={<i className='tabler-moneybag' style={{ fontSize: 14 }} />}
                onClick={() => setOpenModalPayment(true)}
              >
                Pagar
              </Button>
            )}

            {/* Edit button (solo en ASIGNADA) */}
            {shipment.shipmentEstatus === 'ASIGNADA' && (
              <Button
                fullWidth
                size='small'
                variant='tonal'
                color='primary'
                sx={{ fontSize: '0.7rem', py: 0.5 }}
                startIcon={<i className='tabler-edit' style={{ fontSize: 14 }} />}
                onClick={handleEditNavigate}
              >
                Editar
              </Button>
            )}

            {/* Detail button */}
            <Button
              fullWidth
              size='small'
              variant='tonal'
              color='secondary'
              sx={{ fontSize: '0.7rem', py: 0.5 }}
              startIcon={<i className='tabler-eye' style={{ fontSize: 14 }} />}
              onClick={handleNavigate}
            >
              Detalle
            </Button>
          </Box>
        </CardContent>
      </Card>

      <ModalDetailPayment
        openModal={openModalPayment}
        setOpenModal={setOpenModalPayment}
        shipmentId={shipment.shipmentId}
      />
    </>
  )
}

// export default KanbanCard
