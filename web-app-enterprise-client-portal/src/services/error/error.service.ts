import { put } from '../server/api.service'

export async function notifyErrorInSite(request: { screen: string; errorMessage: string }) {
  return await put('/error-notification/client-site', request)
}
