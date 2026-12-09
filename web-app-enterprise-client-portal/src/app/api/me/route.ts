import { NextResponse } from 'next/server'

import { get } from '@/services/server/api.service'

/**
 * GET → obtener información del usuario logueado
 */
export async function GET() {
  try {
    const data = await get(
      '/me'
    )

    return NextResponse.json(data)

  } catch (error: any) {
    return NextResponse.json(
      { message: error.message },
      { status: error.status || 500 }
    )
  }
}
