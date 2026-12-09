/**
 * app/api/orders/payment-order/route.ts
 */

import { type NextRequest, NextResponse } from 'next/server'

import { post, put } from '@/services/server/api.service'

/**
 * POST → crear orden de pago
 */
export async function POST(req: NextRequest) {
  try {
    console.log('➡️ PAYMENT ORDER POST')

    const body = await req.json()

    console.log('BODY →', body)

    const data = await post('/payment-order', body)

    return NextResponse.json(data)
  } catch (error: any) {
    console.error('Payment order POST Proxy Error:', error)

    return NextResponse.json(
      { message: error.message },
      { status: error.status || 500 }
    )
  }
}

/**
 * PUT → actualizar orden de pago
 */
export async function PUT(req: NextRequest) {
  try {
    console.log('➡️ PAYMENT ORDER PUT')

    const body = await req.json()

    console.log('BODY →', body)

    const data = await put('/payment-order', body)

    return NextResponse.json(data)
  } catch (error: any) {
    console.error('Payment order PUT Proxy Error:', error)

    return NextResponse.json(
      { message: error.message },
      { status: error.status || 500 }
    )
  }
}
