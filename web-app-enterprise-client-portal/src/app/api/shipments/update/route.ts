// src/app/api/shipments/update/route.ts — PUT actualizar orden de trabajo

import { type NextRequest, NextResponse } from 'next/server'

import { put } from '@/services/server/api.service'

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json()
    const data = await put('/shipment/update-shipment-client', body)

    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json(
      { error: true, message: error.message },
      { status: error.status || 500 }
    )
  }
}
