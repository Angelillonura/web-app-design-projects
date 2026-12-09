import { type NextRequest, NextResponse } from 'next/server'

import { get } from '@/services/server/api.service'

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  try {
    // 1️⃣ Await params
    const { path } = await context.params

    const backendPath = path.join('/')

    // 2️⃣ Query params
    const searchParams =
      req.nextUrl.searchParams.toString()

    const url = `/catalogs/${backendPath}${
      searchParams ? `?${searchParams}` : ''
    }`

    console.log('Proxy SAT →', url)

    // 3️⃣ Llamar backend
    const data = await get(url)

    return NextResponse.json(data)

  } catch (error: any) {
    console.error('SAT Proxy Error:', error)

    return NextResponse.json(
      { message: error.message },
      { status: error.status || 500 }
    )
  }
}
