import type { IShipment } from './Shipment'

// ============================================================
// Utils
// ============================================================

export function generateShipmentUUID(): string {
  let id = ''
  const chars = '0123456789abcdef'

  for (let i = 0; i < 32; i++) {
    id += chars[Math.floor(Math.random() * 16)]
  }

  return `shi_${id}`
}

// ============================================================
// Enums
// ============================================================

export enum TypeFlowEnum {
  NEW = 'Add',
  EDIT = 'Edit',
  VIEW = 'view'
}

// ============================================================
// Interfaces de material del formulario
// ============================================================

export interface IShipmentMaterial {
  material: string
  high: number
  heigth: number
  width: number
  piece: number
  weight: number
  totalWeight: number
  description: string
  customerProductId?: string
}

export const DEFAULT_MATERIAL = {
  id: '',
  material: '',
  high: '',
  height: '',
  width: '',
  piece: '',
  weight: '',
  totalWeight: '',
  description: '',
  customerProductId: ''
}

// ============================================================
// Props de los Steps
// ============================================================

export interface IShipmentStep1Props {
  handleNext: () => void
  shipment: IShipment
  typeFlow: TypeFlowEnum
  setShipment: (event: IShipment) => void
}

export interface IShipmentStep2Props extends IShipmentStep1Props {
  handlePrev: () => void
}

export interface IShipmentStep3Props {
  handlePrev: () => void
  shipment: IShipment
  typeFlow: TypeFlowEnum
  setShipment: (event: IShipment) => void
}
