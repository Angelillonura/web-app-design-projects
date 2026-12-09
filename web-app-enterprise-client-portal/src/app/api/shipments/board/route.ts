// src/app/api/shipments/board/route.ts

import { NextResponse } from 'next/server'

import { get } from '@/services/server/api.service'

export async function GET() {
  try {
    const data = await get('/get-shipments/board-clients')

    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json(
      { error: true, message: error.message },
      { status: error.status || 500 }
    )
  }
}
