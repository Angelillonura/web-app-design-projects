// ============================================================
// Interfaces de archivos
// ============================================================

export interface IShipmentFilesUpload {
  temporaryFileId: string
  fileName: string
  urlFile: string
}

export interface IFilesToShipment {
  shipmentFilesId: string
  filename: string
  files: string
  document: null
  nameInk: null
  ink: null
  shipmentId: string
  shipmentFileEnum: string
  materialName: null
  shipmentMaterialAddressId: null
}

export enum ExtensionTypeEnum {
  PDF = 'pdf',
  PNG = 'png',
  JPG = 'jpg',
  JPEG = 'jpeg',
  DOC = 'doc',
  DOCX = 'docx',
  XLS = 'xls',
  XLSX = 'xlsx'
}

// ============================================================
// Props de componentes
// ============================================================

export interface ShipmentFilesProps {
  filesUpload: IShipmentFilesUpload[]
  setFilesUpload: (files: IShipmentFilesUpload[]) => void
}

export interface ModalShipmentFilesProps {
  viewModal: boolean
  setViewModal: (event: boolean) => void
  fileSelected: IShipmentFilesUpload
}

export interface DocumentUploadToOrderProps {
  files: IFilesToShipment[]
  title: string
}
