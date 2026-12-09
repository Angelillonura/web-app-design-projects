import { type NextRequest, NextResponse } from 'next/server'

import {
  get,
  post
} from '@/services/server/api.service'

/**
 * GET → consultas client-company
 */
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path } = await context.params

    const backendPath = path.join('/')

    const searchParams =
      req.nextUrl.searchParams.toString()

    const url = `/client-company/${backendPath}${
      searchParams ? `?${searchParams}` : ''
    }`

    console.log('CLIENT-COMPANY GET →', url)

    const data = await get(url)

    return NextResponse.json(data)

  } catch (error: any) {
    console.error(
      'Client company GET Proxy Error:',
      error
    )

    return NextResponse.json(
      { message: error.message },
      { status: error.status || 500 }
    )
  }
}

/**
 * POST → afiliación / acciones
 */
export async function POST(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path } = await context.params

    const backendPath = path.join('/')

    const body = await req.json()

    const url = `/client-company/${backendPath}`

    console.log('CLIENT-COMPANY POST →', url)
    console.log('BODY →', body)

    const data = await post(url, body)

    return NextResponse.json(data)

  } catch (error: any) {
    console.error(
      'Client company POST Proxy Error:',
      error
    )

    return NextResponse.json(
      { message: error.message },
      { status: error.status || 500 }
    )
  }
}
