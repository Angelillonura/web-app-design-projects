'use client'

import { useCallback, useEffect, useState } from 'react'

import dayjs from 'dayjs'

import { Alert, Box, Button, Stack, Typography } from '@mui/material'

import { getShipmentDeliveryModel } from '@/services/shipment/shipment.service'

import type { IShipmentFilesUpload, IShipmentDeliveryModel, ConfirmationDeliveryProps } from '@/interfaces/shipment'
import {
  ShipmentDeliveryStatus,
  DELIVERY_STATUS_COLOR,
  DELIVERY_STATUS_TEXT
} from '@/interfaces/shipment'

import { ModalAcceptOrRejectDelivery } from './ModalAcceptOrRejectDelivery'
import { ShipmentFileVisualizer } from '@components/shipments'

// ============================================================
// Componente
// ============================================================

export const ConfirmationDelivery = ({ shipmentId }: ConfirmationDeliveryProps) => {
  const [shipmentConfirmation, setShipmentConfirmation] = useState<IShipmentDeliveryModel>({
    deliveryConfirmationId: '',
    description: null,
    ink: null,
    inkURL: null,
    nameReceptor: null,
    releaseDate: 0,
    shipment: null,
    shipmentDeliveryStatus: ShipmentDeliveryStatus.PENDING
  })

  const [openModal, setOpenModal] = useState(false)
  const [decision, setDecision] = useState<'accept' | 'reject'>('accept')
  const [viewModalFiles, setViewModalFiles] = useState(false)

  const [fileSelected, setFileSelected] = useState<IShipmentFilesUpload>({
    temporaryFileId: '',
    fileName: '',
    urlFile: ''
  })

  const [refresh, setRefresh] = useState(true)

  // ============================================================
  // Fetch
  // ============================================================

  const fetchDeliveryModel = useCallback(async () => {
    try {
      const response = await getShipmentDeliveryModel(shipmentId)

      setShipmentConfirmation(response as IShipmentDeliveryModel)
    } catch {
      // Silently fail — component stays in default PENDING state
    }
  }, [shipmentId])

  useEffect(() => {
    if (refresh) {
      fetchDeliveryModel()
      setRefresh(false)
    }
  }, [refresh, fetchDeliveryModel])

  // ============================================================
  // Handlers
  // ============================================================

  const openModalForDecision = useCallback((dec: 'accept' | 'reject') => {
    setOpenModal(true)
    setDecision(dec)
  }, [])

  const handleViewSignature = useCallback(() => {
    setFileSelected({
      temporaryFileId: shipmentConfirmation.deliveryConfirmationId,
      fileName: `${shipmentConfirmation.nameReceptor ?? 'firma'}.jpg`,
      urlFile: shipmentConfirmation.inkURL ?? ''
    })
    setViewModalFiles(true)
  }, [shipmentConfirmation])

  // ============================================================
  // Derived state
  // ============================================================

  const status = shipmentConfirmation.shipmentDeliveryStatus
  const isPending = status === ShipmentDeliveryStatus.PENDING
  const showSignature = status === ShipmentDeliveryStatus.ACCORDANCE || status === ShipmentDeliveryStatus.REFUSED

  // ============================================================
  // Render
  // ============================================================

  return (
    <>
      <Alert severity={DELIVERY_STATUS_COLOR[status]}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          <Typography>{DELIVERY_STATUS_TEXT[status]}</Typography>

          {isPending && (
            <Stack direction='row' spacing={1} sx={{ ml: 'auto' }}>
              <Button
                onClick={() => openModalForDecision('reject')}
                variant='outlined'
                color='error'
                size='small'
              >
                Reportar error
              </Button>
              <Button
                onClick={() => openModalForDecision('accept')}
                variant='contained'
                color='success'
                size='small'
              >
                Aceptar entrega
              </Button>
            </Stack>
          )}
        </Box>
      </Alert>

      {showSignature && (
        <>
          <Typography variant='h4' sx={{ mt: 2 }}>
            {status === ShipmentDeliveryStatus.ACCORDANCE ? 'Firma de conformidad' : 'Firma de rechazo'}
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 2, alignItems: 'center' }}>
            <img
              src={shipmentConfirmation.inkURL ?? ''}
              alt={shipmentConfirmation.nameReceptor ?? 'Firma'}
              onClick={handleViewSignature}
              style={{ height: 100, width: 100, borderRadius: '10%', cursor: 'pointer' }}
            />
            <Box>
              <Typography variant='h6'>Firmó: {shipmentConfirmation.nameReceptor}</Typography>
              <Typography variant='h6'>
                Fecha: {dayjs(shipmentConfirmation.releaseDate).format('DD-MM-YYYY HH:mm:ss')}
              </Typography>
            </Box>
          </Stack>
        </>
      )}

      <ModalAcceptOrRejectDelivery
        openModal={openModal}
        setOpenModal={setOpenModal}
        decision={decision}
        shipmentId={shipmentId}
        setRefresh={setRefresh}
      />

      <ShipmentFileVisualizer
        viewModal={viewModalFiles}
        setViewModal={setViewModalFiles}
        fileSelected={fileSelected}
      />
    </>
  )
}
