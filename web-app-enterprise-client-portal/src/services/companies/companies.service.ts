import type { ClientCompanyDTO, ICompaniesList, RequestCompany } from '@/interfaces/common/Companies'

/**
 *  Service for managing client companies
 */
export async function getPermissionToCreateShipments() {
  const res = await fetch('/api/client-company/get-permission')

  if (!res.ok) {
    const error = await res.json()

    throw new Error(error.message)
  }

  return res.json()
}

/**
 * Get all companies affiliated to the client
 * @param filter - Search filter
 * @param page - Page number
 * @param size - Page size
 */
export async function getCompanies(filter: string = '', page: number = 0, size: number = 100): Promise<any> {
  const queryParams = new URLSearchParams()

  if (filter) queryParams.append('filter', filter)
  queryParams.append('page', page.toString())
  queryParams.append('size', size.toString())

  const res = await fetch(`/api/client-company/list?${queryParams.toString()}`)

  if (!res.ok) {
    const error = await res.json()

    throw new Error(error.message)
  }

  return res.json()
}

/**
 * Search for a company by its code
 * @param companyCode - 6-character company code
 */
export async function searchCompanyByCode(companyCode: string): Promise<RequestCompany> {
  const res = await fetch(`/api/company/client/company-code/${companyCode}`)

  if (!res.ok) {
    const error = await res.json()

    throw new Error(error.message)
  }

  return res.json()
}

/**
 * Send affiliation request to a company
 * @param dto - Client company affiliation request data
 */
export async function sendRequestToAffiliateCompany(dto: ClientCompanyDTO) {
  const res = await fetch('/api/client-company/request-to-company', {
    method: 'POST',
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

/**
 * Get all active companies
 */
export async function getCompaniesActive(): Promise<ICompaniesList[]> {
  const res = await fetch('/api/client-company/get-companies-active')

  if (!res.ok) {
    const error = await res.json().catch(() => ({}))

    throw new Error(error.message || 'Error al obtener compañías')
  }

  return res.json()
}
