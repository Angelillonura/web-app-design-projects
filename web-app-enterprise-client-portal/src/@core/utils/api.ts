import type { ErrorHandler } from '@/interfaces/common/ErrorHandler'

export const handleErrorResponse = (text: string): ErrorHandler => {
  try {
    const error = JSON.parse(text)

    return {
      message: error.humanMessage ? error.humanMessage : error.message,
      status: error.errorCode ? error.errorCode : error.status,
      error: true
    }
  } catch (e) {
    return {
      error: true,
      message: 'An unexpected error has occurred',
      status: 500
    }
  }
}

export const fakeApiCall = (data: any, duration = 5000) => {
  return new Promise(resolve => {
    setTimeout(function () {
      resolve(data)
    }, duration)
  })
}
