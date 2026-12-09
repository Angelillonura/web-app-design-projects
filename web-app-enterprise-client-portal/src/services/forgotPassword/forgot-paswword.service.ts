import type { ForgotPasswordStep1Response } from "@/interfaces/forgotPassword/forgotPassword"
import { publicGet, publicPatch, publicPost } from "../server/api-public.service"

export async function validateEmail(email: string): Promise<ForgotPasswordStep1Response> {
  return await publicPost(`/customers/users/${email}/attributes/token`)
}

export async function validateCode(memberId: string, userName: string, token: string) {
  return await publicGet(`/customers/${memberId}/users/${userName}/attributes/token/${token}`)
}

export async function resetPassword(memberId: string, token: string, password: string) {
  return await publicPatch(`/customers/${memberId}/attributes/password/${password}/${token}`)
}
