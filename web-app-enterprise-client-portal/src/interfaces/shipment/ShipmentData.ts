// ============================================================
// Interface de datos del Shipment (respuesta completa del endpoint)
// ============================================================

import type { AddressShipment, MaterialShipment, IContainer, ShipmentStatus } from './Shipment'
import type { IFilesToShipment } from './ShipmentFiles'

export interface IOperatorFileEvidence extends IFilesToShipment {
  shipmentFileEnum: string
}

export interface IMemberOperatorDTO {
  firstName: string
  lastName: string
  taxId: string
  imgUrl?: string
}

export interface ITruckDTO {
  brand: string
  model: string
  plate: string
  imgUrl: string
}

export interface IShipmentData {
  shipmentId: string
  shipmentType: string
  shipmentEstatus: ShipmentStatus | string
  shipmentDateStart: number
  shipmentDateEnd: number
  address: AddressShipment[]
  material: MaterialShipment[]
  additionalPermitions: boolean
  permitionsDescription: string | null
  maneuverDescription: string | null
  memberOperatorDTO: IMemberOperatorDTO | null
  truckDTO: ITruckDTO | null
  listContainerInfo: IContainer[]
  listDocumentOperator: IOperatorFileEvidence[]
  listDocumentFinish: IFilesToShipment[]
  paymentData: {
    amount: number
    clabe: string
    shipmentReference: string
  } | null
}
