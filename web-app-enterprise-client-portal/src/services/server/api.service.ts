import axios, { type AxiosInstance } from 'axios'
import { getServerSession } from 'next-auth'

import { authOptions } from '@/libs/auth'

export const getServerApiInstance = async (): Promise<AxiosInstance> => {
  const session = await getServerSession(authOptions)

  const token = (session as any)?.user?.accessToken as string | undefined

  const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_PRIVATE_SERVICES_URL,
    headers: {
      'Content-Type': 'application/json',
      ...(token && {
        Authorization: `Bearer ${token}`
      })
    }
  })

  api.interceptors.response.use(
    response => response,
    error => {
      const status = error.response?.status

      console.error('API Server Error:', status)

      if (status === 404) {
        return Promise.reject({
          status,
          message: error.response?.data?.developerMessage || 'Recurso no encontrado'
        })
      }

      if (status === 409) {
        return Promise.reject({
          status,
          message: error.response?.data?.message || 'Conflicto'
        })
      }

      if (status === 500) {
        return Promise.reject({
          status,
          message: 'Error interno del servidor'
        })
      }

      return Promise.reject(error)
    }
  )

  return api
}

// Métodos genéricos usando la instancia con token
export const get = async <T>(url: string, params?: any): Promise<T> => {
  const api = await getServerApiInstance()
  const response = await api.get<T>(url, { params })

  return response.data
}

export const post = async <T>(url: string, body?: any): Promise<T> => {
  const api = await getServerApiInstance()
  const response = await api.post<T>(url, body)

  return response.data
}

/**
 * POST con FormData (multipart/form-data).
 *
 * No usa getServerApiInstance porque esa instancia hardcodea
 * Content-Type: application/json, lo cual rompe multipart/form-data.
 */
export const postFormData = async <T>(url: string, formData: FormData): Promise<T> => {
  const session = await getServerSession(authOptions)

  const token = (session as any)?.user?.accessToken as string | undefined

  const response = await axios.post<T>(`${process.env.NEXT_PUBLIC_PRIVATE_SERVICES_URL}${url}`, formData, {
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    }
  })

  return response.data
}

export const put = async <T>(url: string, body?: any): Promise<T> => {
  const api = await getServerApiInstance()
  const response = await api.put<T>(url, body)

  return response.data
}

export const del = async <T>(url: string): Promise<T> => {
  const api = await getServerApiInstance()
  const response = await api.delete<T>(url)

  return response.data
}

export default {
  get,
  post,
  postFormData,
  put,
  del
}
