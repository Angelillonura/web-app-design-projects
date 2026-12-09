import { type NextRequest, NextResponse } from 'next/server'

import { get, put } from '@/services/server/api.service'

/**
 * GET → obtener datos fiscales
 */
export async function GET() {
  try {
    const data = await get(
      '/client/get-client-data'
    )

    return NextResponse.json(data)

  } catch (error: any) {
    return NextResponse.json(
      { message: error.message },
      { status: error.status || 500 }
    )
  }
}

/**
 * PUT → actualizar datos fiscales
 */
export async function PUT(req: NextRequest) {
  try {
    const body = await req.json()

    const data = await put(
      '/clients/update-fiscal-information',
      body
    )

    return NextResponse.json(data)

  } catch (error: any) {
    return NextResponse.json(
      { message: error.message },
      { status: error.status || 500 }
    )
  }
}
