import axios, { type AxiosInstance, type AxiosResponse } from 'axios'

const getApiInstance = async (): Promise<AxiosInstance> => {
  //console.log('session', session)

  const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_PUBLIC_SERVICES_URL,
    headers: {
      'Content-Type': 'application/json'
    }
  })

  // Interceptor de respuesta para manejo centralizado de errores
  api.interceptors.response.use(
    (response: AxiosResponse) => response,
    error => {
      //console.log(error)

      const status = error.response?.status

      //console.log('status --->', status)

      if (status === 401 || status === 403) {
        console.warn('🔐 Token inválido o expirado, cerrando sesión')
      }

      if (status === 404) {
        return Promise.reject({
          status,
          message: error.response?.data?.developerMessage || 'Recurso no encontrado'
        })
      }

      return Promise.reject(error)
    }
  )

  return api
}

export const publicGet = async <T>(url: string, params?: any): Promise<T> => {
  const api = await getApiInstance()
  const response = await api.get<T>(url, { params })

  return response.data
}

export const publicPost = async <T>(url: string, body?: any): Promise<T> => {
  const api = await getApiInstance()
  const response = await api.post<T>(url, body)

  return response.data
}

export const publicPatch = async <T>(url: string, body?: any): Promise<T> => {
  const api = await getApiInstance()
  const response = await api.patch<T>(url, body)

  return response.data
}
