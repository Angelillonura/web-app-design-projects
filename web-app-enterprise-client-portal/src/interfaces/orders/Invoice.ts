export interface InvoiceInterface {
  uuid:                  string;
  internalUrlPdf:        string;
  internalUrlXml:        string;
  invoiceDate:           number;
  expeditionPlace:       string;
  currency:              string;
  total:                 number;
  conceptCode:           null;
  conceptDescription:    null;
  request:               any;
  response:              null;
  errorResponse:         null;
  jsonData:              string;
  status:                string;
  invoiceRequester:      null;
  company:               string;
  member:                null;
  clientId:              string;
  shipmentId:            string;
  folioUuid:             string;
  cancelationResponse:   null;
  canGenerateComplement: null;
  isPurchaseOfPoints:    null;
  complements:           IComplement[];
  viewComplements:       boolean;
  invoiceTypeEnum:       string;
  invoiceEkrava:         null;
}

export interface IComplement {
  invoiceComplementsId: string;
  invoiceUuid:          string;
  urlPdf:               string;
  urlXml:               string;
  invoiceDate:          number;
  request:              string;
  response:             string;
  jsonData:             null;
  folioUuid:            string;
  cancelationResponse:  null;
  complementType:       string;
  status:               string;
}


export interface IInvoiceTableProp {
  invoices: InvoiceInterface[]
}

export interface TModalInvoiceDetail {
  viewModal: boolean;
  setViewModal: (event: boolean) => void;
  invoice: InvoiceInterface | null;
  setInvoice: (event: InvoiceInterface | null) => void;
}


export interface InvoiceRequest {
  folio: string;
  serie: string;
  emisor: Emisor;
  receptor: Receptor;
  conceptos: Concepto[];
  formaPago: string;
  condicionesPago: string;
  subTotal: number;
  total: number;
  iva: number;
  moneda: string;
  tipoCambio: string;
  tipoComprobante: string;
  metodoPago: string;
  lugarExpedicion: string;
  email: string;
  phone: string;
  isRFCMoral: boolean;
  retencion: number;
  clientId: string;
  shipmentId: string;
  certificateId: string;
}

export interface Emisor {
  rfc: string;
  nombre: string;
  regimenFiscal: string;
}

export interface Receptor {
  rfc: string;
  nombre: string;
  domicilioFiscalReceptor: string;
  regimenFiscalReceptor: string;
  usoCFDI: string;
}

export interface Concepto {
  conceptId: string;
  claveProdServ: string;
  claveUnidad: string;
  cantidad: number;
  unidad: string;
  descripcion: string;
  valorUnitario: number;
  descuento: number;
  importe: number;
  noIdentificacion: string;
}

export const DefaultInvoiceRequest: InvoiceRequest = {
  "folio": "2024-08-26-12:28:06",
  "serie": "2024",
  "emisor": {
    "rfc": "EKU9003173C9",
    "nombre": "",
    "regimenFiscal": "601"
  },
  "receptor": {
    "rfc": "EKU9003173C9",
    "nombre": "ESCUELA KEMPER URGATE",
    "domicilioFiscalReceptor": "20928",
    "regimenFiscalReceptor": "601",
    "usoCFDI": "G03"
  },
  "conceptos": [
    {
      "conceptId": "78101800",
      "claveProdServ": "78101800",
      "claveUnidad": "E48",
      "cantidad": 1,
      "unidad": "",
      "descripcion": "Servicio de transporte de carga",
      "valorUnitario": 1000,
      "descuento": 0,
      "importe": 1000,
      "noIdentificacion": "001"
    }
  ],
  "formaPago": "99",
  "condicionesPago": "",
  "subTotal": 1000,
  "total": 1120,
  "iva": 160,
  "moneda": "MXN",
  "tipoCambio": "1",
  "tipoComprobante": "I",
  "metodoPago": "PPD",
  "lugarExpedicion": "20928",
  "email": "yoseft@yopmail.com",
  "phone": "3242323423",
  "isRFCMoral": true,
  "retencion": 40,
  "clientId": "b637e7d9c07b44ee9409ff4c05b72b8e",
  "shipmentId": "319e64e7-b1fa-219a-11f0-ee0b6af16aad",
  "certificateId": "dac0e4a6d5a141638fa0642bc307bc1b"
}
