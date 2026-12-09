export interface ForgotPasswordStep1Props {
  handleNext: () => void
  setEmail: (event: string) => void
  setMemberId: (event: string) => void
}
export interface ForgotPasswordStep2Props {
  handleNext: () => void
  setCode: (event: string) => void
  email: string
  memberId: string
}

export interface ForgotPasswordStep3Props {
  handleNext: () => void
  memberId: string
  code: string
}

export interface ForgotPasswordStep1Response {
  memberId: string
  creationDate: number
  resetToken: string | null
  username: string | null
}

export type ForgotPasswordErrorType = {
  message: string[]
}
