// ============================================================
// Interfaces de Confirmación de Entrega
// ============================================================

export enum ShipmentDeliveryStatus {
  ACCORDANCE = 'ACCORDANCE',
  PENDING = 'PENDING',
  REFUSED = 'REFUSED',
  AUTOMATIC_RELEASE = 'AUTOMATIC_RELEASE'
}

export interface IShipmentDeliveryModel {
  deliveryConfirmationId: string
  description: string | null
  ink: string | null
  inkURL: string | null
  nameReceptor: string | null
  releaseDate: number
  shipment: string | null
  shipmentDeliveryStatus: ShipmentDeliveryStatus
}

// ============================================================
// Props de componentes
// ============================================================

export interface ConfirmationDeliveryProps {
  shipmentId: string
}

export interface ModalAcceptOrRejectDeliveryProps {
  openModal: boolean
  setOpenModal: (open: boolean) => void
  decision: 'accept' | 'reject'
  shipmentId: string
  setRefresh: (refresh: boolean) => void
}

export interface IConfirmationDeliveryForm {
  name: string
  errorReport: string
}

// ============================================================
// Mapas de estado → UI
// ============================================================

export const DELIVERY_STATUS_COLOR: Record<ShipmentDeliveryStatus, 'success' | 'info' | 'error' | 'warning'> = {
  [ShipmentDeliveryStatus.ACCORDANCE]: 'success',
  [ShipmentDeliveryStatus.PENDING]: 'info',
  [ShipmentDeliveryStatus.REFUSED]: 'error',
  [ShipmentDeliveryStatus.AUTOMATIC_RELEASE]: 'warning'
}

export const DELIVERY_STATUS_TEXT: Record<ShipmentDeliveryStatus, string> = {
  [ShipmentDeliveryStatus.ACCORDANCE]:
    'La orden ha sido entregada y se ha confirmado la entrega. Gracias por tu confianza.',
  [ShipmentDeliveryStatus.PENDING]:
    'El operador ha entregado la orden y está en espera de tu confirmación para liberar su pago.',
  [ShipmentDeliveryStatus.REFUSED]:
    'Lamentamos que el servicio no cumplió con tus expectativas. Reconocemos la importancia de brindar un servicio de alta calidad.',
  [ShipmentDeliveryStatus.AUTOMATIC_RELEASE]:
    'La orden ha sido entregada. No se recibió firma de conformidad, por lo que se ha procedido a la liberación automática del pago.'
}
