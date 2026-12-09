// src/app/api/shipments/geocoding/[place]/route.ts — GET buscar direcciones

import { type NextRequest, NextResponse } from 'next/server'

import { get } from '@/services/server/api.service'

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ place: string }> }
) {
  try {
    const { place } = await context.params
    const data = await get(`/catalogs/geocoding/${place}`)

    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json(
      { error: true, message: error.message },
      { status: error.status || 500 }
    )
  }
}
