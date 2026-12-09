// ============================================================
// Interfaces de Factura (Invoice)
// ============================================================

export interface InvoiceInterface {
  uuid: string
  internalUrlPdf: string
  internalUrlXml: string
  invoiceDate: number
  expeditionPlace: string
  currency: string
  total: number
  conceptCode: string | null
  conceptDescription: string | null
  request: Record<string, unknown> | null
  response: string | null
  errorResponse: string | null
  jsonData: string
  status: string
  invoiceRequester: string | null
  company: string
  member: string | null
  clientId: string
  shipmentId: string
  folioUuid: string
  cancelationResponse: string | null
  canGenerateComplement: boolean | null
  isPurchaseOfPoints: boolean | null
  complements: IComplement[]
  viewComplements: boolean
  invoiceTypeEnum: string
  invoiceEkrava: string | null
}

// ============================================================
// Complementos de pago
// ============================================================

export interface IComplement {
  invoiceComplementsId: string
  invoiceUuid: string
  urlPdf: string
  urlXml: string
  invoiceDate: number
  request: string
  response: string
  jsonData: string | null
  folioUuid: string
  cancelationResponse: string | null
  complementType: string
  status: string
}

// ============================================================
// Props de componentes
// ============================================================

export interface InvoiceTableProps {
  invoices: InvoiceInterface[]
}

export interface ModalInvoiceDetailProps {
  viewModal: boolean
  setViewModal: (open: boolean) => void
  invoice: InvoiceInterface | null
  setInvoice: (invoice: InvoiceInterface | null) => void
}

// ============================================================
// Request para crear factura
// ============================================================

export interface Emisor {
  rfc: string
  nombre: string
  regimenFiscal: string
}

export interface Receptor {
  rfc: string
  nombre: string
  domicilioFiscalReceptor: string
  regimenFiscalReceptor: string
  usoCFDI: string
}

export interface Concepto {
  conceptId: string
  claveProdServ: string
  claveUnidad: string
  cantidad: number
  unidad: string
  descripcion: string
  valorUnitario: number
  descuento: number
  importe: number
  noIdentificacion: string
}

export interface InvoiceRequest {
  folio: string
  serie: string
  emisor: Emisor
  receptor: Receptor
  conceptos: Concepto[]
  formaPago: string
  condicionesPago: string
  subTotal: number
  total: number
  iva: number
  moneda: string
  tipoCambio: string
  tipoComprobante: string
  metodoPago: string
  lugarExpedicion: string
  email: string
  phone: string
  isRFCMoral: boolean
  retencion: number
  clientId: string
  shipmentId: string
  certificateId: string
}

// ============================================================
// Defaults
// ============================================================

export const DEFAULT_INVOICE_REQUEST: InvoiceRequest = {
  folio: '',
  serie: new Date().getFullYear().toString(),
  emisor: {
    rfc: '',
    nombre: '',
    regimenFiscal: '601'
  },
  receptor: {
    rfc: '',
    nombre: '',
    domicilioFiscalReceptor: '',
    regimenFiscalReceptor: '601',
    usoCFDI: 'G03'
  },
  conceptos: [
    {
      conceptId: '78101800',
      claveProdServ: '78101800',
      claveUnidad: 'E48',
      cantidad: 1,
      unidad: '',
      descripcion: 'Servicio de transporte de carga',
      valorUnitario: 0,
      descuento: 0,
      importe: 0,
      noIdentificacion: '001'
    }
  ],
  formaPago: '99',
  condicionesPago: '',
  subTotal: 0,
  total: 0,
  iva: 0,
  moneda: 'MXN',
  tipoCambio: '1',
  tipoComprobante: 'I',
  metodoPago: 'PPD',
  lugarExpedicion: '',
  email: '',
  phone: '',
  isRFCMoral: true,
  retencion: 0,
  clientId: '',
  shipmentId: '',
  certificateId: ''
}
