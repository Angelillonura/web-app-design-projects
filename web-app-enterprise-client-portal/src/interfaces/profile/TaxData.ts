export interface IModalTaxData {
  openModal: boolean
  setOpenModal: (openModal: boolean) => void
  client: ClientDTO
  setRefresh: (setRefresh: boolean) => void
}

export interface IClientOBJ {
  client: ClientDTO
  setOpenModal: (openModal: boolean) => void
  setRefresh: (setRefresh: boolean) => void
}

export interface ClientDTO {
  clientId: string
  companyId: string | null
  memberId: string | null
  name: string | null
  lastName: string | null
  motherLastName: string | null
  active: boolean
  email: string | null
  phone: string | null
  rfcReceptor: string | null
  businessName: string | null
  fiscalRegime: string | null
  taxResidence: number | null
  useCFDI: string | null
  status: number | null
}

export interface RequestClientDTO {
  clientId: string
  name: string
  lastName: string
  motherLastName: string
  email: string
  phone: string
  rfcReceptor: string
  businessName: string
  fiscalRegime: string
  taxResidence: string
  useCFDI: string
}

export const DefaultClientDTO = {
  clientId: '',
  companyId: null,
  memberId: '',
  name: null,
  lastName: null,
  motherLastName: null,
  active: true,
  email: null,
  phone: null,
  rfcReceptor: null,
  businessName: null,
  fiscalRegime: null,
  taxResidence: null,
  useCFDI: null,
  status: 200
}

export interface ITaxDataForm {
  name: string
  lastName: string
  motherLastName: string
  rfcReceptor: string
  email: string
  businessName: string
  phone: string
  taxResidence: number
  fiscalRegime: string
  useCFDI: string
}
