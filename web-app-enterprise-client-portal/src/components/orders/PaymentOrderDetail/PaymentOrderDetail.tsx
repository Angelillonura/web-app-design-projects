'use client'

import { useCallback, useEffect, useState } from 'react'

import { useRouter, useParams } from 'next/navigation'

import {
  Alert,
  Button,
  Grid,
  Typography,
  Box,
  Paper,
  Stack
} from '@mui/material'

import { sileo } from 'sileo'

import type { Locale } from '@configs/i18n'

import Spinner from '@/components/spinner/Spinner'
import InfoCard from '@/components/InfoCards'
import ModalAction from '@/components/ModalAction'
import { WorkOrdersTable } from '@/components/orders/WorkOrdersTable'
import { ModalWorkOrders } from '@/components/orders/ModalWorkOrders'

import { formatNumber } from '@/@core/utils/UtilitiesCmp'
import { getLocalizedUrl } from '@/utils/i18n'
import {
  cancelPaymentOrder,
  getPaymentOrderComplement,
  getPaymentOrderDetail,
  getPaymentOrderReport,
  removeWorkOrderFromPayment
} from '@/services/orders/orders.service'

import {
  PaymentStatusEnum,
  TypeFlowAction,
  paymentStatusColor,
  paymentStatusText
} from '@/interfaces/orders/Orders'
import type { PaymentOrder, WorkOrderSummary } from '@/interfaces/orders/Orders'

// ============================================================
// Componente principal
// ============================================================

export const PaymentOrderDetail = ({ id }: { id: string }) => {
  const router = useRouter()
  const { lang: locale } = useParams()

  const [paymentOrderDetail, setPaymentOrderDetail] = useState<PaymentOrder | null>(null)
  const [workOrders, setWorkOrders] = useState<WorkOrderSummary[]>([])

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [openModal, setOpenModal] = useState(false)
  const [openModalAction, setOpenModalAction] = useState(false)
  const [savedShipmentIds, setSavedShipmentIds] = useState<Set<string>>(new Set())

  // ============================================================
  // Fetch de datos
  // ============================================================

  const fetchPaymentOrderDetail = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await getPaymentOrderDetail(id)

      if (response.paymentOrderStatus === PaymentStatusEnum.PAID) {
        await getPaymentOrderComplement(id)
      }

      setPaymentOrderDetail(response)
      setWorkOrders(response.shipments)
      setSavedShipmentIds(new Set(response.shipments.map(s => s.shipmentId)))
    } catch {
      setError('Error al cargar el detalle de la orden de pago')
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchPaymentOrderDetail()
  }, [fetchPaymentOrderDetail])

  // ============================================================
  // Navegación
  // ============================================================

  const handleNavigate = useCallback(() => {
    router.push(getLocalizedUrl('/orders/payment-orders', locale as Locale))
  }, [router, locale])

  // ============================================================
  // Acciones
  // ============================================================

  const handleCancelPayment = useCallback(async () => {
    if (!paymentOrderDetail) return

    if (paymentOrderDetail.paymentOrderStatus !== PaymentStatusEnum.PENDING) {
      sileo.error({ title: 'Error', description: 'No se puede modificar la orden de pago' })

      return
    }

    try {
      setLoading(true)

      await cancelPaymentOrder(paymentOrderDetail.paymentOrderId)
      sileo.success({ title: 'Éxito', description: 'Orden de pago cancelada' })
      handleNavigate()
    } catch {
      sileo.error({ title: 'Error', description: 'Error al cancelar la orden de pago' })
    } finally {
      setLoading(false)
    }
  }, [paymentOrderDetail, handleNavigate])

  const handleDownloadReport = useCallback(async (paymentOrderId: string) => {
    try {
      setLoading(true)

      const response = await getPaymentOrderReport(paymentOrderId)

      if (response) {
        const url = window.URL.createObjectURL(response)
        const link = document.createElement('a')

        link.href = url
        link.download = `reporte_orden_pago_${paymentOrderId}.pdf`
        document.body.appendChild(link)
        link.click()
        link.remove()
        window.URL.revokeObjectURL(url)
      }
    } catch {
      sileo.error({ title: 'Error', description: 'Error al generar el reporte' })
    } finally {
      setLoading(false)
    }
  }, [])

  const handleNewWorkOrders = useCallback((value: WorkOrderSummary[]) => {
    setWorkOrders(prev => {
      const existingIds = new Set(prev.map(o => o.shipmentId))
      const newOrders = value.filter(o => !existingIds.has(o.shipmentId))

      return [...prev, ...newOrders]
    })
  }, [])

  const handleRemoveOrders = useCallback(
    async (value: WorkOrderSummary[]) => {
      if (!paymentOrderDetail) return

      // Regla fundamental: mínimo 1 orden de trabajo
      const remainingCount = workOrders.length - value.length

      if (remainingCount < 1) {
        sileo.error({
          title: 'Acción no permitida',
          description: 'La orden de pago debe tener al menos una orden de trabajo'
        })

        return
      }

      const shipmentId = value[0].shipmentId
      const isSavedInBackend = savedShipmentIds.has(shipmentId)

      // Si aún no está guardada en el backend → solo quitar del state local
      if (!isSavedInBackend) {
        setWorkOrders(prev =>
          prev.filter(o => !value.some(toRemove => toRemove.shipmentId === o.shipmentId))
        )

        sileo.success({ title: 'Éxito', description: 'Orden removida exitosamente' })

        return
      }

      // Si ya está en el backend → llamar API para eliminarla
      try {
        setLoading(true)

        await removeWorkOrderFromPayment(
          shipmentId,
          paymentOrderDetail.paymentOrderId
        )

        setPaymentOrderDetail(prev =>
          prev ? { ...prev, amount: prev.amount - value[0].suggestedCost } : prev
        )

        setWorkOrders(prev =>
          prev.filter(o => !value.some(toRemove => toRemove.shipmentId === o.shipmentId))
        )

        // Actualizar el set de guardadas
        setSavedShipmentIds(prev => {
          const next = new Set(prev)

          next.delete(shipmentId)

          return next
        })

        sileo.success({ title: 'Éxito', description: 'Orden removida exitosamente' })
      } catch {
        sileo.error({ title: 'Error', description: 'Error al remover la orden de trabajo' })
      } finally {
        setLoading(false)
      }
    },
    [paymentOrderDetail, workOrders.length, savedShipmentIds]
  )

  // ============================================================
  // Estado de error — inline, no crashea la página
  // ============================================================

  if (error) {
    return (
      <Paper elevation={0} sx={{ p: 4, bgcolor: 'background.paper', borderRadius: 2 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            py: 8,
            gap: 2,
            border: '2px dashed',
            borderColor: 'divider',
            borderRadius: 3
          }}
        >
          <i className='tabler-alert-triangle' style={{ fontSize: 48, opacity: 0.4 }} />
          <Typography variant='h6' color='text.secondary'>
            {error}
          </Typography>
          <Stack direction='row' spacing={2}>
            <Button variant='outlined' onClick={fetchPaymentOrderDetail} startIcon={<i className='tabler-refresh' />}>
              Intentar de nuevo
            </Button>
            <Button variant='tonal' color='secondary' onClick={handleNavigate} startIcon={<i className='tabler-arrow-left' />}>
              Volver al listado
            </Button>
          </Stack>
        </Box>
      </Paper>
    )
  }

  if (!paymentOrderDetail) return null

  // ============================================================
  // Render
  // ============================================================

  const isPending = paymentOrderDetail.paymentOrderStatus === PaymentStatusEnum.PENDING

  return (
    <Paper elevation={0} sx={{ p: 4, bgcolor: 'background.paper', borderRadius: 2 }}>
      {loading && <Spinner />}

      <Box sx={{ mb: 4 }}>
        <Typography variant='h5' fontWeight='bold'>
          Detalle de la orden de pago
        </Typography>
      </Box>

      {/* Info Cards */}
      <Grid container spacing={3} sx={{ mb: 6 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <InfoCard
            title='Cuenta CLABE'
            subtitle='Número cuenta clabe'
            value={paymentOrderDetail.clabe || 'No registrado'}
            borderColor='#7367F0'
            icon={<i className='tabler-credit-card' style={{ fontSize: 30, color: '#7367F0' }} />}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <InfoCard
            title='Banco'
            subtitle='Nombre'
            value='Monex'
            borderColor='#C1272D'
            icon={<i className='tabler-building-bank' style={{ fontSize: 30, color: '#C1272D' }} />}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <InfoCard
            title='Referencia'
            subtitle='Número de referencia'
            value={paymentOrderDetail.reference || 'N/A'}
            borderColor='#FF9F43'
            icon={<i className='tabler-hash' style={{ fontSize: 30, color: '#FF9F43' }} />}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <InfoCard
            title='Monto'
            subtitle='Total'
            value={`$${formatNumber(paymentOrderDetail.amount)} MXN`}
            borderColor='#00BAD1'
            icon={<i className='tabler-currency-dollar' style={{ fontSize: 30, color: '#00BAD1' }} />}
          />
        </Grid>
      </Grid>

      {/* Acciones según estatus */}
      {isPending ? (
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          justifyContent='space-between'
          alignItems='center'
          sx={{ mb: 4 }}
        >
          <Button
            color='error'
            variant='tonal'
            onClick={() => setOpenModalAction(true)}
            endIcon={<i className='tabler-x' />}
          >
            Cancelar orden de pago
          </Button>

          <Stack direction='row' spacing={2} sx={{ ml: 'auto' }}>
            <Button
              color='info'
              variant='tonal'
              onClick={() => handleDownloadReport(paymentOrderDetail.paymentOrderId)}
              endIcon={<i className='tabler-file-type-pdf' />}
            >
              Generar reporte
            </Button>
            <Button
              variant='contained'
              onClick={() => setOpenModal(true)}
              endIcon={<i className='tabler-plus' />}
            >
              Agregar orden de trabajo
            </Button>
          </Stack>
        </Stack>
      ) : (
        <Alert severity={paymentStatusColor[paymentOrderDetail.paymentOrderStatus]} sx={{ mb: 4 }}>
          {paymentStatusText[paymentOrderDetail.paymentOrderStatus]}
        </Alert>
      )}

      {/* Tabla de órdenes de trabajo */}
      <Box sx={{ mb: 2 }}>
        <Typography variant='h5' fontWeight='bold'>
          Listado de Órdenes de Trabajo Asociadas
        </Typography>
      </Box>

      <Box sx={{ minHeight: '50vh', mt: 3 }}>
        <WorkOrdersTable
          workOrders={workOrders}
          handleNavigate={handleNavigate}
          handlePrev={handleNavigate}
          typeFlow={TypeFlowAction.EDIT}
          paymentOrderId={paymentOrderDetail.paymentOrderId}
          setPaymentOrders={handleRemoveOrders}
          paymentDetail={paymentOrderDetail}
        />
      </Box>

      {/* Modal: agregar órdenes de trabajo */}
      {paymentOrderDetail.shipments.length > 0 && (
        <ModalWorkOrders
          openModal={openModal}
          setOpenModal={setOpenModal}
          companyId={paymentOrderDetail.shipments[0].companyId}
          setNewWorkOrders={handleNewWorkOrders}
        />
      )}

      {/* Modal: confirmar cancelación */}
      <ModalAction
        openModal={openModalAction}
        setOpenModal={setOpenModalAction}
        onConfirm={handleCancelPayment}
      />
    </Paper>
  )
}
