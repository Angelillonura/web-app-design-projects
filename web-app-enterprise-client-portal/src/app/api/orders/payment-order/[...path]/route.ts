/**
 * app/api/orders/payment-order/[...path]/route.ts
 */

import { type NextRequest, NextResponse } from 'next/server'

import { get, del, getServerApiInstance } from '@/services/server/api.service'

/**
 * GET → catch-all para rutas dinámicas de payment-order:
 *   /payment-order/:id                       → detalle
 *   /payment-order/:startDate/:endDate       → listado por fechas
 *   /payment-order/complement/:id            → complemento de pago
 *   /payment-order/report/:id                → reporte PDF
 */
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path } = await context.params
    const backendPath = path.join('/')
    const searchParams = req.nextUrl.searchParams.toString()

    const url = `/payment-order/${backendPath}${
      searchParams ? `?${searchParams}` : ''
    }`

    console.log('PAYMENT ORDER GET →', url)

    // ── Caso especial: reporte PDF ──
    if (path[0] === 'report') {
      const api = await getServerApiInstance()

      const response = await api.get(url, {
        responseType: 'arraybuffer'
      })

      return new NextResponse(response.data, {
        status: 200,
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `attachment; filename="reporte_orden_pago_${path[1]}.pdf"`
        }
      })
    }

    // ── Caso normal: JSON ──
    const data = await get(url)

    return NextResponse.json(data)
  } catch (error: any) {
    console.error('Payment order GET Proxy Error:', error)

    return NextResponse.json(
      { message: error.message },
      { status: error.status || 500 }
    )
  }
}

/**
 * DELETE → catch-all para eliminaciones:
 *   /payment-order/detail/:shipmentId/:paymentOrderId  → remover OT de OP
 *   /payment-order/:paymentOrderId                     → cancelar OP
 */
export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path } = await context.params
    const backendPath = path.join('/')
    const url = `/payment-order/${backendPath}`

    console.log('PAYMENT ORDER DELETE →', url)

    const data = await del(url)

    return NextResponse.json(data)
  } catch (error: any) {
    console.error('Payment order DELETE Proxy Error:', error)

    return NextResponse.json(
      { message: error.message },
      { status: error.status || 500 }
    )
  }
}
