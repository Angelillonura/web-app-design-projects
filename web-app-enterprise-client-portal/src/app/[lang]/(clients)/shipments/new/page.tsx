import { NewShipment } from '@components/shipments'
import { TypeActions } from '@/interfaces/shipment'

const NewShipmentPage = () => {
  return <NewShipment typeAction={TypeActions.ADD} />
}

export default NewShipmentPage
