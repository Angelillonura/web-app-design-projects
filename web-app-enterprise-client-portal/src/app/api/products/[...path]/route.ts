import { type NextRequest, NextResponse } from 'next/server'

import { get } from '@/services/server/api.service'

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  try {

    // 1️⃣ Obtener segmentos dinámicos
    const { path } = await context.params

    const backendPath = path.join('/')

    // 2️⃣ Query params opcionales
    const searchParams =
      req.nextUrl.searchParams.toString()

    const url = `/customer-product/${backendPath}${
      searchParams ? `?${searchParams}` : ''
    }`

    console.log('PRODUCT DETAIL →', url)

    const data = await get(url)

    return NextResponse.json(data)

  } catch (error: any) {
    console.error(
      'Customer product detail Proxy Error:',
      error
    )

    return NextResponse.json(
      { message: error.message },
      { status: error.status || 500 }
    )
  }
}
