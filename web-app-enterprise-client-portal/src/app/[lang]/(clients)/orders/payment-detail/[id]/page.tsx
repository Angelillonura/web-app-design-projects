import type { Metadata } from 'next'

import { PaymentOrderDetail } from '@/components/orders/PaymentOrderDetail'

export const metadata: Metadata = {
  title: 'Detalle de orden de pago',
  description: 'Detalle completo de la orden de pago'
}

const PaymentOrderDetailPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params

  return <PaymentOrderDetail id={id} />
}

export default PaymentOrderDetailPage
