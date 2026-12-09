// src/app/api/shipments/upload/route.ts — POST subir archivo (FormData)

import { type NextRequest, NextResponse } from 'next/server'

import { postFormData } from '@/services/server/api.service'

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()

    // Reconstruir FormData para Node.js / axios
    const forwardData = new FormData()

    for (const [key, value] of formData.entries()) {
      forwardData.append(key, value)
    }

    const data = await postFormData('/shipment/temporary-document-finish', forwardData)

    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json(
      { error: true, message: error.message },
      { status: error.status || 500 }
    )
  }
}
