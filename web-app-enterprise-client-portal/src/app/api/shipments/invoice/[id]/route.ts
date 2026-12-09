// src/app/api/shipments/invoice/[id]/route.ts — GET factura por shipment

import { type NextRequest, NextResponse } from 'next/server'

import { get } from '@/services/server/api.service'

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
    const data = await get(`/invoice/get-by-shipment/${id}`)

    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json(
      { error: true, message: error.message },
      { status: error.status || 500 }
    )
  }
}
