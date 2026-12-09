import { NewShipment } from '@components/shipments'
import { TypeActions } from '@/interfaces/shipment'

interface EditShipmentPageProps {
  params: Promise<{ id: string }>
}

const EditShipmentPage = async ({ params }: EditShipmentPageProps) => {
  const { id } = await params

  return <NewShipment typeAction={TypeActions.EDIT} idShipment={id} />
}

export default EditShipmentPage
