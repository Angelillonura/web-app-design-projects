import { type NextRequest, NextResponse } from 'next/server'

import { get, post, put } from '@/services/server/api.service'

export async function GET(req: NextRequest) {
  try {


    // Query params
    const searchParams =
      req.nextUrl.searchParams.toString()

    const url = `/customer-product${
      searchParams ? `?${searchParams}` : ''
    }`

    console.log('CUSTOMER-PRODUCT GET →', url)

    const data = await get(url)

    return NextResponse.json(data)

  } catch (error: any) {
    console.error(
      'Customer product GET Proxy Error:',
      error
    )

    return NextResponse.json(
      { message: error.message },
      { status: error.status || 500 }
    )
  }
}


/**
 * POST → crear producto
 */
export async function POST(req: NextRequest) {
  try {
    console.log('➡️ PRODUCTS POST')

    // 1️⃣ Leer body del client
    const body = await req.json()

    console.log('BODY →', body)

    // 2️⃣ Endpoint backend
    const url = '/customer-product'

    const data = await post(url, body)

    return NextResponse.json(data)

  } catch (error: any) {
    console.error(
      'Customer product POST Proxy Error:',
      error
    )

    return NextResponse.json(
      { message: error.message },
      { status: error.status || 500 }
    )
  }
}

/**
 * PUT → actualizar producto
 */
export async function PUT(req: NextRequest) {
  try {
    console.log('➡️ PRODUCTS PUT')

    // 1️⃣ Leer body del client
    const body = await req.json()

    console.log('BODY →', body)

    // 2️⃣ Endpoint backend
    const url = '/customer-product'

    const data = await put(url, body)

    return NextResponse.json(data)

  } catch (error: any) {
    console.error(
      'Customer product PUT Proxy Error:',
      error
    )

    return NextResponse.json(
      { message: error.message },
      { status: error.status || 500 }
    )
  }
}
