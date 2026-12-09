import { publicPost } from '../server/api-public.service'

export async function validateIfTheEmailExists(email: string): Promise<any> {
  return await publicPost(`/customers/users/${email}/attributes/token`)
}

export async function registerClientUser(dto: any): Promise<any> {
  return await publicPost(`/registry-user-client`, dto)
}
