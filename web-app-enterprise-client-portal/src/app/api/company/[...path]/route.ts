import { type NextRequest, NextResponse } from 'next/server'

import { get } from '@/services/server/api.service'

export async function GET(req: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  try {

    const { path } = await context.params

    const backendPath = path.join('/')


    const searchParams = req.nextUrl.searchParams.toString()

    console.log(searchParams, 'params')

    const url = `/companies/${backendPath}${searchParams ? `?${searchParams}` : ''}`

    console.log('COMPANY  →', url)

    // 3️⃣ Llamar backend
    const data = await get(url)

    return NextResponse.json(data)
  } catch (error: any) {
    console.error('Company Proxy Error:', error)

    return NextResponse.json({ message: error.message }, { status: error.status || 500 })
  }
}
