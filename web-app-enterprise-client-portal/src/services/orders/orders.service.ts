import type { CreatePaymentOrderDTO, UpdatePaymentOrderDTO } from '@/interfaces/orders/OrderForms'
import type { PaymentOrder, WorkOrderSummary } from '@/interfaces/orders/Orders'

// ============================================================
// Work Orders (Órdenes de trabajo)
// ============================================================

/** Obtiene las órdenes de trabajo disponibles para pago de una compañía */
export async function getWorkOrders(companyId: string) {
  const res = await fetch(`/api/orders/work-orders/${companyId}`)

  if (!res.ok) {
    const error = await res.json()

    throw new Error(error.message)
  }

  return res.json() as Promise<{ content: WorkOrderSummary[] }>
}

// ============================================================
// Payment Orders (Órdenes de pago) - CRUD
// ============================================================

/** Crea una nueva orden de pago */
export async function createPaymentOrder(data: CreatePaymentOrderDTO) {
  const res = await fetch('/api/orders/payment-order', {
    method: 'POST',
    body: JSON.stringify(data),
    headers: { 'Content-Type': 'application/json' }
  })

  if (!res.ok) {
    const error = await res.json()

    throw new Error(error.message)
  }

  return res.json() as Promise<PaymentOrder>
}

/** Actualiza una orden de pago existente */
export async function updatePaymentOrder(data: UpdatePaymentOrderDTO) {
  const res = await fetch('/api/orders/payment-order', {
    method: 'PUT',
    body: JSON.stringify(data),
    headers: { 'Content-Type': 'application/json' }
  })

  if (!res.ok) {
    const error = await res.json()

    throw new Error(error.message)
  }

  return res.json() as Promise<PaymentOrder>
}

/** Obtiene el listado de órdenes de pago filtrado por rango de fechas */
export async function getPaymentOrdersList(
  page: number,
  size: number,
  startDate: string,
  endDate: string,
  filter: string
) {
  const queryParams = new URLSearchParams()

  if (filter) queryParams.append('filter', filter)
  queryParams.append('page', page.toString())
  queryParams.append('size', size.toString())

  const res = await fetch(
    `/api/orders/payment-order/${startDate}/${endDate}?${queryParams.toString()}`
  )

  if (!res.ok) {
    const error = await res.json()

    throw new Error(error.message)
  }

  return res.json() as Promise<{ content: PaymentOrder[]; totalPages: number }>
}

/** Obtiene el detalle de una orden de pago */
export async function getPaymentOrderDetail(paymentOrderId: string) {
  const res = await fetch(`/api/orders/payment-order/${paymentOrderId}`)

  if (!res.ok) {
    const error = await res.json()

    throw new Error(error.message)
  }

  return res.json() as Promise<PaymentOrder>
}

// ============================================================
// Payment Orders - Acciones
// ============================================================

/** Remueve una orden de trabajo de una orden de pago */
export async function removeWorkOrderFromPayment(shipmentId: string, paymentOrderId: string) {
  const res = await fetch(`/api/orders/payment-order/detail/${shipmentId}/${paymentOrderId}`, {
    method: 'DELETE'
  })

  if (!res.ok) {
    const error = await res.json()

    throw new Error(error.message)
  }

  return res.json()
}

/** Cancela una orden de pago */
export async function cancelPaymentOrder(paymentOrderId: string) {
  const res = await fetch(`/api/orders/payment-order/${paymentOrderId}`, {
    method: 'DELETE'
  })

  if (!res.ok) {
    const error = await res.json()

    throw new Error(error.message)
  }

  return res.json()
}

/** Obtiene el complemento de pago */
export async function getPaymentOrderComplement(paymentOrderId: string) {
  const res = await fetch(`/api/orders/payment-order/complement/${paymentOrderId}`)

  if (!res.ok) {
    const error = await res.json()

    throw new Error(error.message)
  }

  return res.json()
}

/**
 * Genera el reporte PDF de una orden de pago.
 */
export async function getPaymentOrderReport(paymentOrderId: string) {
  const res = await fetch(`/api/orders/payment-order/report/${paymentOrderId}`)

  if (!res.ok) {
    throw new Error('Error al generar el reporte')
  }

  return res.blob()
}
