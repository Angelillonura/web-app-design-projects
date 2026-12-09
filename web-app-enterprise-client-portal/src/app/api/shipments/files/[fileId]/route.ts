// src/app/api/shipments/files/[fileId]/route.ts — DELETE eliminar archivo

import { type NextRequest, NextResponse } from 'next/server'

import { del } from '@/services/server/api.service'

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ fileId: string }> }
) {
  try {
    const { fileId } = await context.params
    const data = await del(`/shipment/delete-shipment-file/${fileId}`)

    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json(
      { error: true, message: error.message },
      { status: error.status || 500 }
    )
  }
}
