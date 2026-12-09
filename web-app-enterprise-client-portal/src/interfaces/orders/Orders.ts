import type { AlertColor } from '@mui/material'

// ============================================================
// Enums
// ============================================================

/** Estatus posibles de una orden de pago */
export enum PaymentStatusEnum {
  PENDING = 'PENDING',
  CANCELLED = 'CANCELLED',
  PAID = 'PAID'
}

/** Tipo de flujo en la tabla de órdenes de trabajo */
export enum TypeFlowAction {
  ADD = 'ADD',
  EDIT = 'EDIT',
  GET = 'GET'
}

// ============================================================
// Mapas de estatus → UI
// ============================================================

/** Color del Alert de MUI según estatus de pago */
export const paymentStatusColor: Record<PaymentStatusEnum, AlertColor> = {
  [PaymentStatusEnum.PENDING]: 'info',
  [PaymentStatusEnum.CANCELLED]: 'error',
  [PaymentStatusEnum.PAID]: 'success'
}

/** Texto descriptivo según estatus de pago */
export const paymentStatusText: Record<PaymentStatusEnum, string> = {
  [PaymentStatusEnum.PENDING]: 'Orden de pago en espera a ser procesada.',
  [PaymentStatusEnum.CANCELLED]: 'Esta orden de pago ha sido cancelada.',
  [PaymentStatusEnum.PAID]: 'Esta orden de pago ya ha sido pagada.'
}

/** Traducción al español del estatus de pago */
export const paymentStatusLabel: Record<PaymentStatusEnum, string> = {
  [PaymentStatusEnum.PENDING]: 'Pendiente',
  [PaymentStatusEnum.CANCELLED]: 'Cancelada',
  [PaymentStatusEnum.PAID]: 'Pagada'
}

// ============================================================
// Interfaces principales
// ============================================================

/** Orden de pago - entidad principal del módulo */
export interface PaymentOrder {
  paymentOrderId: string
  clientId: string
  clabe: string
  reference: string
  amount: number
  paymentOrderStatus: PaymentStatusEnum
  lastUpdate: number
  shipments: WorkOrderSummary[]
}

/** Resumen de una orden de trabajo dentro de una orden de pago */
export interface WorkOrderSummary {
  shipmentId: string
  companyId: string
  companyName: string
  companyLogo: string
  material: string
  paymentReference: number
  shipmentDateStart: number
  shipmentDateEnd: number
  truckId: string
  urlTruck: string | null
  urlContainer: string | null
  memberId: string
  paymentReceived: boolean
  offers: number
  suggestedCost: number
  offerAccepted: string | null
  shipmentType: string
  shipmentEstatus: string
  invoiceId: string
  clientId: string
  description: string | null
  deliveryWasConfirmed: boolean
  paymentOrderDetailId: string
  address: WorkOrderAddress[]
}

/** Dirección de origen/destino de una orden de trabajo */
export interface WorkOrderAddress {
  shipmentAddressId: string
  addresType: string
  address: string
  demarcation: string
  externalNumber: string
  internalNumber: string
  indications: string
  latitude: string
  longitude: string
  postalCode: string
  state: string
  stateClave: boolean | null
  town: string
}
