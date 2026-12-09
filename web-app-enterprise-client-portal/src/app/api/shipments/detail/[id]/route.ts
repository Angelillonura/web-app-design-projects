// src/app/api/shipments/order/[id]/route.ts — GET orden individual (edición)

import { type NextRequest, NextResponse } from 'next/server'

import { get } from '@/services/server/api.service'

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
    const data = await get(`/shipment/client-order/${id}`)

    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json(
      { error: true, message: error.message },
      { status: error.status || 500 }
    )
  }
}
