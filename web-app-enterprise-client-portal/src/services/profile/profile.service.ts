import type { ClientDTO, RequestClientDTO } from '@/interfaces/profile/TaxData'
import { get } from '@/services/server/api.service'

// import { RequestTypeEnum } from '@/interfaces/common/RequestType'

export async function getTaxData(): Promise<ClientDTO> {
  const res = await fetch('/api/profile')

  if (!res.ok) {
    const error = await res.json()

    throw new Error(error.message)
  }

  return res.json()
}

export async function updateClientTaxInformation(
  dto: RequestClientDTO
) {
  const res = await fetch('/api/profile', {
    method: 'PUT',
    body: JSON.stringify(dto),
    headers: {
      'Content-Type': 'application/json'
    }
  })

  if (!res.ok) {
    const error = await res.json()

    throw new Error(error.message)
  }

  return res.json()
}

export async function getPermissionToCreateShipments() {
  return get('/client-company/get-permission')
}

export async function aboutMe(): Promise<any> {
    const res = await fetch('/api/me')

  if (!res.ok) {
    const error = await res.json()

    throw new Error(error.message)
  }

  return res.json()
}
