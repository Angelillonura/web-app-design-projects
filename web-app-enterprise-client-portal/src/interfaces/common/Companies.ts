export interface ICompaniesList {
  companyId: string
  companyCode: string
  commerceName: string
  commerceLogo: string
  clientId: string
  nameClient: string
  lastName: string
  status: ClientCompanyStatusEnum
  legalName: string
  rfc: string
}

export interface CompaniesToRadio extends ICompaniesList {
  isSelected: boolean
}

export enum ClientCompanyStatusEnum {
  ACTIVE = 'ACTIVE',
  PENDING = 'PENDING',
  REFUSED = 'REFUSED',
  INACTIVE = 'INACTIVE'
}

export interface IClientCompanyModal {
  viewModal: boolean
  type: ModalTypeEnum
  status: ClientCompanyStatusEnum
}

export interface ClientCompanyModalOBJ {
  modalOptions: IClientCompanyModal
  setmodalOptions: (event: IClientCompanyModal) => void
  setrefresh: (event: boolean) => void
}

export interface CompanyAfiliationAction {
  setmodalOptions: (event: IClientCompanyModal) => void
}

export enum ModalTypeEnum {
  DETAIL,
  FORM
}

export const value4ClientCompanyStatus = {
  ACTIVE: 'Activo',
  PENDING: 'Pendiente',
  REFUSED: 'Rechazado'
}

export const DefaultClientCompanyModal: IClientCompanyModal = {
  viewModal: false,
  type: ModalTypeEnum.DETAIL,
  status: ClientCompanyStatusEnum.ACTIVE
}

export interface RequestCompany {
  companyId: string
  legalName: string
  commerceName: string
  commerceLogo: string | null
  companyCode: string
  hasSendRequest: boolean
}

export const DefaultRequestCompany: RequestCompany = {
  companyId: '',
  legalName: '',
  commerceName: '',
  commerceLogo: '',
  companyCode: '',
  hasSendRequest: false
}
export interface IAfiliationStep1 {
  handleNext: () => void
  setCompanyRequest: (setCompanyRequest: RequestCompany) => void
}

export interface IAfiliationStep2 {
  handlePrev: () => void
  companyRequest: RequestCompany
  setrefresh: (event: boolean) => void
  setmodalOptions: (event: IClientCompanyModal) => void
}

export interface ClientCompanyDTO {
  companyId: string
  status: ClientCompanyStatusEnum
}

export interface ICompaniesTableProp {
  companies: ICompaniesList[]
  selectedCompany?: ICompaniesList | null
  setSelectedCompany?: (event: ICompaniesList) => void
  screenWhereIsUsed: ScreenWhereIsUSed
  setmodalOptions?: (event: IClientCompanyModal) => void
}

export enum ScreenWhereIsUSed {
  COMPANIES_LIST = 'COMPANIES_LIST',
  SHIPMENTS = 'SHIPMENTS',
  NEW_ORDER = 'NEW_ORDER',
  PRODUCT_LIST = 'PRODUCT_LIST'
}

export const DefaultCompanySelect: CompaniesToRadio = {
  companyId: '',
  companyCode: '',
  commerceName: '',
  commerceLogo: '',
  clientId: '',
  nameClient: '',
  lastName: '',
  status: ClientCompanyStatusEnum.ACTIVE,
  isSelected: false,
  rfc: '',
  legalName: '',
}
