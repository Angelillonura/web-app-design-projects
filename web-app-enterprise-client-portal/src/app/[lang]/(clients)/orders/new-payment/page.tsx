import { Card, CardContent } from '@mui/material'

import { NewPaymentOrder } from '@/components/orders/NewPaymentOrder'

const NewPaymentOrderPage = () => {
  return (
    <Card>
      <CardContent>
        <NewPaymentOrder />
      </CardContent>
    </Card>
  )
}

export default NewPaymentOrderPage
