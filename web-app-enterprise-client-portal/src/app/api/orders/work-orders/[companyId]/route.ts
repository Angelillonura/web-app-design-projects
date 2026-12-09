/**
 *app/api/orders/work-orders/[companyId]/route.ts
 *
 * Proxy para órdenes de trabajo (shipments) disponibles para pago.
 * Backend: GET /shipments-client/to-payment/:companyId
 */

import { type NextRequest, NextResponse } from 'next/server'

import { get } from '@/services/server/api.service'

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ companyId: string }> }
) {
  try {
    const { companyId } = await context.params

    const searchParams = req.nextUrl.searchParams.toString()

    const url = `/shipments-client/to-payment/${companyId}${
      searchParams ? `?${searchParams}` : '?page=0&size=100'
    }`

    console.log('WORK ORDERS GET →', url)

    const data = await get(url)

    return NextResponse.json(data)
  } catch (error: any) {
    console.error('Work orders GET Proxy Error:', error)

    return NextResponse.json(
      { message: error.message },
      { status: error.status || 500 }
    )
  }
}
