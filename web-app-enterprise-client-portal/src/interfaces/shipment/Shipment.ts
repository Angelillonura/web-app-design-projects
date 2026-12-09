import type { IPlacesResponse } from '@/components/shipments/search-place/InterfacesInputSearchPlace'
import type { IShipmentFilesUpload } from './ShipmentFiles'
import type { ITruckDTO, IMemberOperatorDTO } from './ShipmentData'
import type { InvoiceInterface } from './Invoice'

// ============================================================
// Enums
// ============================================================

export enum TypeActions {
  EDIT = 'Edit',
  ADD = 'Add'
}

export enum TypeAddress {
  ORIGIN = 'ORIGEN',
  DESTINATION = 'DESTINO'
}

export enum TypeAssignmentEnum {
  DIRIGIDA = 'DIRIGIDA',
  PUBLICO = 'PUBLICO'
}

export enum ShipmentStatus {
  OFERTADAS = 'OFERTADAS',
  ASIGNADA = 'ASIGNADA',
  APROBADO = 'APROBADO',
  EN_PROCESO = 'EN_PROCESO',
  ATENDIDO = 'ATENDIDO',
  CANCELADO = 'CANCELADO'
}

// ============================================================
// Interfaces de dirección
// ============================================================

export interface AddressShipment {
  shipmentAddressId: string
  address: string
  addresType: string
  demarcation: string
  externalNumber: string
  indications: string
  internalNumber: string
  latitude: string
  longitude: string
  postalCode: string
  state: string
  stateClave: boolean | null
  town: string
}

// ============================================================
// Interfaces de material
// ============================================================

export interface MaterialShipment {
  shipmentMaterialId: string
  material: string
  description: string
  heigth: number
  high: number
  width: number
  piece: number
  weight: number
  isTotalWeight: boolean
  mark: string
  shipmentMarerialType: string
}

// ============================================================
// Interfaces de Shipment (orden de trabajo)
// ============================================================

export interface IShipment {
  shipmentId: string
  startDate: Date | string
  endDate: Date | string
  materials: MaterialShipment[]
  permitionsDescription: string | null
  companyId: string | null
  origin: IPlacesResponse | null
  destination: IPlacesResponse | null
  files: IShipmentFilesUpload[]
  listDocumentOperator?: IShipmentFilesUpload[]
  address?: AddressShipment[]
  shipmentDateStart?: number
  shipmentDateEnd?: number
  shipmentEstatus?: string
  shipmentType?: string
}

export interface IShipmentDetail extends IShipment {
  memberOperatorDTO: IMemberOperatorDTO | null
  truckDTO: ITruckDTO | null
  listContainerInfo: IContainer[]
  material: MaterialShipment[]
}

// ============================================================
// Interfaces de Container
// ============================================================

export interface IContainer {
  idTruckContainer: string
  plates: string
  tireAxles: number
  capacity: number
  hasKingPing: boolean
  containerTypeId: number
  companyId: string | null
  memberId: string
  longContainer: number
  expirationPoliza: Date
  width: number
  height: number
  active: boolean
  brand: string
  model: string
  year: string
  internalControl: string
  locked: boolean
  circulationCardUrl: string
  pdfPolizaUrl: string
  imgUrl: string
  containerName: string
  ekravaRevision: string
}

// ============================================================
// Interfaces de respuesta del API
// ============================================================

export interface ShipmentResponse {
  shipmentId: string
  shipmentDateStart: number
  shipmentDateEnd: number
  shipmentEstatus: string
  shipmentType: string
  additionalPermitions: boolean
  permitionsDescription: string
  companyId: string
  clientId: string
  memberId: string | null
  suggestedCost: number
  distance: number
  duration: number
  weightShipment: number
  take: string
  requireManeuver: boolean
  maneuverDescription: string | null
  deliveryRequirements: string
  genericConsigmentNote: boolean
  isAuthorized: boolean | null
  buyBalance: boolean
  externalOpe: boolean
  paymentReceived: boolean
  gain: number | null
  discountedAmount: number | null
  offeredAmount: number | null
  address: AddressShipment[]
  material: MaterialShipment[]
  container: unknown[]
  listContainerInfo: unknown[]
  listDocumentOperator: DocumentOperator[]
  listDocumentFinish: unknown[]
  memberOperatorDTO: IMemberOperatorDTO | null
  truckDTO: ITruckDTO | null
  memberOwner: unknown
  offersReceived: unknown
  multyDeliveryAddressList: unknown
  canCreateLetterPorte: boolean | null
  latitude: string | null
  longitude: string | null
  invoiceId: string
  paymentData: PaymentData
  truckId: string | null
  containerDelete: unknown
  materialDelete: unknown
  companyInterbusiness: string | null
  typeContainer: unknown
}

interface DocumentOperator {
  shipmentFilesId: string
  filename: string
  files: string
  document: unknown
  nameInk: string | null
  ink: string | null
  shipmentId: string
  shipmentFileEnum: string
  materialName: string | null
  shipmentMaterialAddressId: string | null
}

interface PaymentData {
  amount: number | null
  clabe: string | null
  shipmentReference: string | null
}

// ============================================================
// Props para sub-componentes de detail
// ============================================================

export interface TransporterTimelineProps {
  memberOperator: IMemberOperatorDTO
  truck: ITruckDTO
  container: unknown
}

export interface MaterialTableProps {
  materials: MaterialShipment[]
}

export interface AddressCardProps {
  address: AddressShipment
  addressType: string
}

export interface InvoiceAndComplementsProps {
  invoice: InvoiceInterface
}

export interface ModalDetailMaterialProps {
  openModal: boolean
  setOpenModal: (open: boolean) => void
  material: MaterialShipment
}

// ============================================================
// Interfaces de tracking
// ============================================================

export interface ITruckLocation {
  locationId: string
  shipmentId: string
  altitude: string
  provider: string
  bearing: string
  locationProvider: string
  latitude: number
  radius: string
  speed: string
  accuracy: string
  longitude: number
}

export interface IOperatorFileEvidence {
  document: null
  filename: string
  files: string
  ink: null
  materialName: null
  nameInk: null
  shipmentFileEnum: string
  shipmentFilesId: string
  shipmentId: string
  shipmentMaterialAddressId: null
}

// ============================================================
// Defaults
// ============================================================

const DEFAULT_ADDRESS: AddressShipment = {
  address: '',
  state: '',
  postalCode: '',
  externalNumber: '',
  addresType: '',
  demarcation: '',
  indications: '',
  internalNumber: '',
  latitude: '',
  longitude: '',
  shipmentAddressId: '',
  stateClave: false,
  town: ''
}

export const DefaultShipment: IShipment = {
  shipmentId: '',
  startDate: '',
  endDate: '',
  materials: [],
  permitionsDescription: null,
  companyId: null,
  origin: null,
  destination: null,
  files: [],
  address: [
    { ...DEFAULT_ADDRESS },
    { ...DEFAULT_ADDRESS }
  ]
}

export const DefaultShipmentDetail: IShipmentDetail = {
  ...DefaultShipment,
  memberOperatorDTO: null,
  truckDTO: null,
  listContainerInfo: [],
  material: []
}
