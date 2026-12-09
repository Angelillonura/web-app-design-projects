// src/app/api/shipments/invoice/route.ts — GET listado de facturas

import { type NextRequest, NextResponse } from 'next/server'

import { get } from '@/services/server/api.service'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl
    const start = searchParams.get('start') || ''
    const end = searchParams.get('end') || ''
    const page = searchParams.get('page') || '0'
    const size = searchParams.get('size') || '10'

    const data = await get(`/invoice-client?start=${start}&end=${end}&page=${page}&size=${size}`)

    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json(
      { error: true, message: error.message },
      { status: error.status || 500 }
    )
  }
}
