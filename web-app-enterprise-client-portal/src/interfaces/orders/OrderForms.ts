import type { ICompaniesList } from '@/interfaces/common/Companies'

import type { PaymentOrder, TypeFlowAction, WorkOrderSummary } from './Orders'

// ============================================================
// Props de tablas
// ============================================================

/** Props para la tabla de órdenes de pago */
export interface PaymentOrdersTableProps {
  paymentOrders: PaymentOrder[]
}

/** Props para la tabla de órdenes de trabajo */
export interface WorkOrdersTableProps {
  workOrders: WorkOrderSummary[]
  handlePrev: () => void
  handleNavigate: () => void
  typeFlow: TypeFlowAction
  setPaymentOrders?: (data: WorkOrderSummary[]) => void
  paymentOrderId?: string
  paymentDetail?: PaymentOrder
}

// ============================================================
// Props de Steps (New Payment Order)
// ============================================================

/** Props para el Step 1 - Selección de compañía */
export interface NewPaymentOrderStep1Props {
  handleNext: () => void
  handleBack: () => void
  company: ICompaniesList | null
  setCompany: (company: ICompaniesList) => void
}

/** Props para el Step 2 - Selección de work orders */
export interface NewPaymentOrderStep2Props {
  handleNext: () => void
  handlePrev: () => void
  company: ICompaniesList | null
}

// ============================================================
// Props de Modales
// ============================================================

/** Props para el modal de lista de work orders */
export interface ModalWorkOrdersProps {
  openModal: boolean
  setOpenModal: (open: boolean) => void
  companyId: string
  setNewWorkOrders: (data: WorkOrderSummary[]) => void
}

// ============================================================
// DTOs de formularios (datos enviados al API)
// ============================================================

/** Datos para crear una nueva orden de pago */
export interface CreatePaymentOrderDTO {
  amount: number
  shipmentIds: string[]
}

/** Datos para actualizar una orden de pago existente */
export interface UpdatePaymentOrderDTO extends CreatePaymentOrderDTO {
  paymentOrderId: string
}

// ============================================================
// Tipos de estado para filtros de fecha
// ============================================================

/** Estado del filtro de rango de fechas */
export interface DateRangeFilter {
  startDate: Date
  endDate: Date
}

/** Valor por defecto del filtro de fechas (mes actual) */
export const defaultDateRange: DateRangeFilter = {
  startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  endDate: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0)
}
