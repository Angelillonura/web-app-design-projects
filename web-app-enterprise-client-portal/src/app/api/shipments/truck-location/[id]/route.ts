// src/app/api/shipments/truck-location/[id]/route.ts — GET ubicacion camion

import { type NextRequest, NextResponse } from 'next/server'

import { get } from '@/services/server/api.service'

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
    const data = await get(`/shipment/truck-location/${id}`)

    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json(
      { error: true, message: error.message },
      { status: error.status || 500 }
    )
  }
}
