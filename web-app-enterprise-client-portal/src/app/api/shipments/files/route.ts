// src/app/api/shipments/files/route.ts — POST asignar archivos a orden

import { type NextRequest, NextResponse } from 'next/server'

import { post } from '@/services/server/api.service'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const data = await post('/shipment/assigned-files-to-shipment', body)

    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json(
      { error: true, message: error.message },
      { status: error.status || 500 }
    )
  }
}
