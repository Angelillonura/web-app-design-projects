import { Card, CardContent, CardHeader } from '@mui/material'

import { PaymentOrdersList } from '@/components/orders/PaymentOrdersList'

const PaymentOrdersPage = () => {
  return (
    <Card>
      <CardHeader title='Órdenes de pago' className='pbe-0' />
      <CardContent>
        <PaymentOrdersList />
      </CardContent>
    </Card>
  )
}

export default PaymentOrdersPage
