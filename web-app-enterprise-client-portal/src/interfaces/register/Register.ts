export type RegisterStep1Props = {
  handleNext: () => void
  setEmail: (event: string) => void
  setPassword: (event: string) => void
}

export interface IRegisterStep2 {
  handlePrev: () => void
  email: string
  password: string
}

export interface RegisterStep1Form {
  email: string
  password: string

}

export interface RegisterStep2Form {
  firstName: string
  lastName: string
  phone: string
}

export interface ClientUserDTO {
  username: string
  password: string
  firstName: string
  lastName: string
  phone: string
}

