// ============================================================
// Interfaces del Tablero Kanban
// ============================================================

export interface IShipmentBoardItem {
  shipmentId: string
  suggestedCost: number
  material: string
  paymentReference: string
  shipmentDateStart: number
  description: string | null
  paymentReceived: boolean
  shipmentEstatus: string
}

export interface IShipmentBoard {
  assigned: IShipmentBoardItem[]
  accepted: IShipmentBoardItem[]
  inProgress: IShipmentBoardItem[]
  attended: IShipmentBoardItem[]
  canceled: IShipmentBoardItem[]
  countAssigned: number
  countAccepted: number
  countInProgress: number
  countAttended: number
  countCanceled: number
}

// ============================================================
// Props de componentes
// ============================================================

export interface KanbanCardProps {
  shipment: IShipmentBoardItem
  accentColor: string
}

export interface KanbanColumnProps {
  title: string
  shipments: IShipmentBoardItem[]
  counter: number
  color: string
  icon: string
}

export interface ModalDetailPaymentProps {
  openModal: boolean
  setOpenModal: (open: boolean) => void
  shipmentId: string
}

export interface IPaymentData {
  amount: number
  clabe: string
  shipmentReference: string
}

// ============================================================
// Configuración de columnas
// ============================================================

export interface ColumnConfig {
  key: keyof Pick<IShipmentBoard, 'assigned' | 'accepted' | 'inProgress' | 'attended' | 'canceled'>
  countKey: keyof Pick<IShipmentBoard, 'countAssigned' | 'countAccepted' | 'countInProgress' | 'countAttended' | 'countCanceled'>
  title: string
  color: string
  icon: string
}

export const BOARD_COLUMNS: ColumnConfig[] = [
  { key: 'assigned', countKey: 'countAssigned', title: 'Asignadas', color: '#7c4dff', icon: 'tabler-clock-hour-4' },
  { key: 'accepted', countKey: 'countAccepted', title: 'Aceptadas', color: '#1565C0', icon: 'tabler-circle-check' },
  { key: 'inProgress', countKey: 'countInProgress', title: 'En proceso', color: '#FF8F00', icon: 'tabler-truck-delivery' },
  { key: 'attended', countKey: 'countAttended', title: 'Atendidas', color: '#2E7D32', icon: 'tabler-checks' },
  { key: 'canceled', countKey: 'countCanceled', title: 'Canceladas', color: '#C62828', icon: 'tabler-x' }
]

// ============================================================
// Defaults
// ============================================================

export const DEFAULT_SHIPMENT_BOARD: IShipmentBoard = {
  assigned: [],
  accepted: [],
  inProgress: [],
  attended: [],
  canceled: [],
  countAssigned: 0,
  countAccepted: 0,
  countInProgress: 0,
  countAttended: 0,
  countCanceled: 0
}
