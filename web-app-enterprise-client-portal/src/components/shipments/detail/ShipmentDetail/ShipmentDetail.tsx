'use client'

import { useCallback, useEffect, useState } from 'react'

import { useRouter, useParams } from 'next/navigation'

import dayjs from 'dayjs'
import axios from 'axios'

import Grid from '@mui/material/Grid'
import { Box, Button, Card, CardContent, Chip, Divider, Typography } from '@mui/material'

import type { Locale } from '@configs/i18n'
import { getLocalizedUrl } from '@/utils/i18n'
import DirectionalIcon from '@/components/DirectionalIcon'
import Spinner from '@/components/spinner/Spinner'
import { getSingleShipment } from '@/services/shipment/shipment.service'

// import { getInvoiceAndComplementsByShipment } from '@/services/invoice.service'
import { MAPBOX_ACCESS_TOKEN } from '@/config/mapbox'

import MapDetailShipment from '../MapDetailShipment/MapDetailShipment'
import { TransporterTimeline, MaterialTable, AddressCard, InvoiceAndComplements, CardEmpty, DocumentsUploadToOrder, ConfirmationDelivery } from '../'

import type { AddressShipment, IShipmentDetail, ShipmentStatus, InvoiceInterface, IShipmentData, IFilesToShipment } from '@/interfaces/shipment'
import { DefaultShipmentDetail as DEFAULT_SHIPMENT_DETAIL } from '@/interfaces/shipment'

// ============================================================
// Constants
// ============================================================

/** Colores de estatus para el Chip */
const STATUS_COLORS: Record<string, 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning'> = {
  ASIGNADA: 'secondary',
  ACEPTADA: 'info',
  EN_PROCESO: 'warning',
  ATENDIDO: 'success',
  CANCELADA: 'error'
}

/** Configuración de las tarjetas de información general */
const INFO_CARDS = [
  { key: 'type', label: 'Tipo de Orden', icon: 'tabler-package', color: '#1565C0' },
  { key: 'status', label: 'Estatus', icon: 'tabler-circle-check', color: '#2E7D32' },
  { key: 'dateStart', label: 'Fecha de embarque', icon: 'tabler-calendar-event', color: '#1565C0' },
  { key: 'dateEnd', label: 'Fecha de entrega', icon: 'tabler-calendar-check', color: '#E65100' }
] as const

// ============================================================
// Componente
// ============================================================

export const ShipmentDetail = ({ id }: { id: string }) => {
  const router = useRouter()
  const { lang: locale } = useParams()

  const [shipment, setShipment] = useState<IShipmentDetail>(DEFAULT_SHIPMENT_DETAIL)
  const [route, setRoute] = useState<GeoJSON.Geometry | null>(null)
  const [shipmentData, setShipmentData] = useState<IShipmentData | null>(null)
  const [origin, setOrigin] = useState<AddressShipment | null>(null)
  const [destination, setDestination] = useState<AddressShipment | null>(null)
  const [invoice, setInvoice] = useState<InvoiceInterface | null>(null)
  const [loading, setLoading] = useState(true)
  const [operatorEvidence, setOperatorEvidence] = useState<IFilesToShipment[]>([])

  // ============================================================
  // Fetches
  // ============================================================

  const fetchRoute = useCallback(async (data: IShipmentData) => {
    if (!data.address || data.address.length < 2) return

    const originAddr = data.address[0]
    const destAddr = data.address[1]

    const url = `https://api.mapbox.com/directions/v5/mapbox/driving/${originAddr.longitude},${originAddr.latitude};${destAddr.longitude},${destAddr.latitude}?geometries=geojson&access_token=${MAPBOX_ACCESS_TOKEN}`

    try {
      const response = await axios.get(url)

      setRoute(response.data.routes[0].geometry)
    } catch {
      // Silently fail — map won't show route
    }
  }, [])

  const fetchInvoiceAndComplements = useCallback(async (_shipmentId: string) => {
    /* try {
      const response = await getInvoiceAndComplementsByShipment(_shipmentId)

      if (!response.error) {
        setInvoice(response)
      }
    } catch {
      // Silently fail — invoice section shows CardEmpty
    } */
  }, [])

  const fetchShipmentDetail = useCallback(async () => {
    setLoading(true)

    try {
      const data = await getSingleShipment(id)

      if (!data) return

      setShipment(data as unknown as IShipmentDetail)

      // Encontrar origen y destino
      const originObj = data.address?.find((item: AddressShipment) => item.addresType === 'ORIGEN') ?? null
      const destinationObj = data.address?.find((item: AddressShipment) => item.addresType === 'DESTINO') ?? null

      setOrigin(originObj)
      setDestination(destinationObj)

      // Separar evidencia del operador sin mutar data original
      const allDocs = (data.listDocumentOperator ?? []) as IFilesToShipment[]

      const evidence = allDocs.filter(
        (item) => item.shipmentFileEnum === 'OPERATOR_EVIDENCE'
      )

      const docsWithoutEvidence = allDocs.filter(
        (item) => item.shipmentFileEnum !== 'OPERATOR_EVIDENCE'
      )

      setOperatorEvidence(evidence)
      setShipmentData({ ...data, listDocumentOperator: docsWithoutEvidence } as unknown as IShipmentData)

      // Fetch paralelos
      fetchInvoiceAndComplements(id)
      fetchRoute(data as unknown as IShipmentData)
    } catch {
      // Error handled by empty state
    } finally {
      setLoading(false)
    }
  }, [id, fetchInvoiceAndComplements, fetchRoute])

  useEffect(() => {
    fetchShipmentDetail()
  }, [fetchShipmentDetail])

  // ============================================================
  // Handlers
  // ============================================================

  const handleGoBack = useCallback(() => {
    router.push(getLocalizedUrl('/shipments/board', locale as Locale))
  }, [router, locale])

  const handleEdit = useCallback(() => {
    router.push(getLocalizedUrl(`/shipments/edit-shipment/${shipment.shipmentId}`, locale as Locale))
  }, [router, shipment.shipmentId, locale])

  // ============================================================
  // Helpers de render
  // ============================================================

  const getInfoValue = (key: string) => {
    switch (key) {
      case 'type': return shipment?.shipmentType || 'N/A'
      case 'status': return shipment?.shipmentEstatus || 'N/A'
      case 'dateStart': return dayjs(shipment?.shipmentDateStart).format('DD/MM/YYYY')
      case 'dateEnd': return dayjs(shipment?.shipmentDateEnd).format('DD/MM/YYYY')
      default: return 'N/A'
    }
  }

  // ============================================================
  // Render
  // ============================================================

  return (
    <Box>
      {loading && <Spinner />}

      {/* ── Información general ── */}
      <Grid container spacing={3}>
        {INFO_CARDS.map(card => (
          <Grid key={card.key} size={{ xs: 6, lg: 3 }}>
            <Card variant='outlined' sx={{ height: '100%' }}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 2.5, '&:last-child': { pb: 2.5 } }}>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: `${card.color}14`,
                    borderRadius: 1.5,
                    flexShrink: 0
                  }}
                >
                  <i className={card.icon} style={{ fontSize: 22, color: card.color }} />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant='caption' color='text.secondary' sx={{ display: 'block' }}>{card.label}</Typography>
                  {card.key === 'status' ? (
                    <Chip
                      label={getInfoValue(card.key)}
                      color={STATUS_COLORS[shipment?.shipmentEstatus ?? ''] || 'default'}
                      size='small'
                      sx={{ mt: 0.5, fontWeight: 600 }}
                    />
                  ) : (
                    <Typography variant='subtitle1' fontWeight={600} noWrap>{getInfoValue(card.key)}</Typography>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* ── Descripción general ── */}
      {shipmentData?.additionalPermitions && (
        <Card variant='outlined' sx={{ mt: 3 }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <i className='tabler-file-description' style={{ fontSize: 20, color: '#1565C0' }} />
              <Typography variant='subtitle1' fontWeight={600}>Descripción general</Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />
            <Typography color='text.secondary'>{shipmentData.permitionsDescription}</Typography>
          </CardContent>
        </Card>
      )}

      {/* ── Maniobra ── */}
      {shipmentData?.maneuverDescription && (
        <Card variant='outlined' sx={{ mt: 3 }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <i className='tabler-crane' style={{ fontSize: 20, color: '#E65100' }} />
              <Typography variant='subtitle1' fontWeight={600}>Maniobra</Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />
            <Typography color='text.secondary'>{shipmentData.maneuverDescription}</Typography>
          </CardContent>
        </Card>
      )}

      {/* ── Mapa y direcciones ── */}
      {(shipment.address?.length ?? 0) > 0 && (
        <Box sx={{ mt: 3 }}>
          {shipmentData && route && (
            <Card variant='outlined' sx={{ mb: 3, overflow: 'hidden' }}>
              <MapDetailShipment
                originLongitude={parseFloat(String(shipmentData.address[0].longitude))}
                originLatitude={parseFloat(String(shipmentData.address[0].latitude))}
                destinationLongitude={parseFloat(String(shipmentData.address[1].longitude))}
                destinationLatitude={parseFloat(String(shipmentData.address[1].latitude))}
                routeMap={route}
                shipmentId={shipmentData.shipmentId}
                shipmentStatus={shipmentData.shipmentEstatus as ShipmentStatus}
              />
            </Card>
          )}

          <Grid container spacing={3}>
            {origin && (
              <Grid size={{ xs: 12, md: 6 }}>
                <AddressCard address={origin} addressType='origin' />
              </Grid>
            )}
            {destination && (
              <Grid size={{ xs: 12, md: 6 }}>
                <AddressCard address={destination} addressType='destination' />
              </Grid>
            )}
          </Grid>
        </Box>
      )}

      {/* ── Materiales ── */}
      <Card variant='outlined' sx={{ mt: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
            <i className='tabler-box' style={{ fontSize: 20, color: '#7c4dff' }} />
            <Typography variant='subtitle1' fontWeight={600}>Materiales</Typography>
          </Box>
          <Divider sx={{ mb: 2 }} />
          <MaterialTable materials={shipment.material} />
        </CardContent>
      </Card>

      {/* ── Transporte + Facturas ── */}
      <Grid container spacing={3} sx={{ mt: 0.5 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          {shipment.memberOperatorDTO && shipment.truckDTO ? (
            <TransporterTimeline
              memberOperator={shipment.memberOperatorDTO}
              truck={shipment.truckDTO}
              container={shipment.listContainerInfo}
            />
          ) : (
            <CardEmpty
              title='Información del transporte'
              icon='tabler-package-export text-xl'
              description='No se encontró información del transporte. Parece que la compañía aún no asigna a un operador para transportar tu carga.'
            />
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          {invoice?.uuid ? (
            <InvoiceAndComplements invoice={invoice} />
          ) : (
            <CardEmpty
              title='Facturas'
              icon='tabler-file-invoice text-xl'
              description='Aún no se generan facturas para esta carga. Las facturas se generarán en cuanto la compañía asigne un operador.'
            />
          )}
        </Grid>
      </Grid>

      {/* ── Documentos cargados ── */}
      {shipmentData?.listDocumentOperator && shipmentData.listDocumentOperator.length > 0 && (
        <Card variant='outlined' sx={{ mt: 3 }}>
          <CardContent>
            <DocumentsUploadToOrder files={shipmentData.listDocumentOperator as unknown as IFilesToShipment[]} title='Documentos cargados a la orden' />
          </CardContent>
        </Card>
      )}

      {/* ── Documentos de entrega ── */}
      {shipmentData?.listDocumentFinish && shipmentData.listDocumentFinish.length > 0 && (
        <Card variant='outlined' sx={{ mt: 3 }}>
          <CardContent>
            <DocumentsUploadToOrder files={shipmentData.listDocumentFinish as unknown as IFilesToShipment[]} title='Documentos de entrega de la orden' />
          </CardContent>
        </Card>
      )}

      {/* ── Evidencia del operador ── */}
      {operatorEvidence.length > 0 && (
        <Card variant='outlined' sx={{ mt: 3 }}>
          <CardContent>
            <DocumentsUploadToOrder files={operatorEvidence} title='Evidencia del operador' />
          </CardContent>
        </Card>
      )}

      {/* ── Confirmación de entrega ── */}
      {shipmentData?.shipmentEstatus === 'ATENDIDO' && (
        <Box sx={{ mt: 3 }}>
          <ConfirmationDelivery shipmentId={shipmentData.shipmentId} />
        </Box>
      )}

      {/* ── Botones de navegación ── */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4, mb: 2 }}>
        <Button
          variant='tonal'
          color='secondary'
          onClick={handleGoBack}
          startIcon={<DirectionalIcon ltrIconClass='tabler-arrow-left' rtlIconClass='tabler-arrow-right' />}
        >
          Regresar
        </Button>
        <Button
          variant='contained'
          onClick={handleEdit}
          endIcon={<DirectionalIcon ltrIconClass='tabler-arrow-right' rtlIconClass='tabler-arrow-left' />}
        >
          Editar
        </Button>
      </Box>
    </Box>
  )
}
