import { ShipmentDetail } from '@components/shipments'

interface ShipmentDetailPageProps {
  params: Promise<{ id: string }>
}

const ShipmentDetailPage = async ({ params }: ShipmentDetailPageProps) => {
  const { id } = await params

  return <ShipmentDetail id={id} />
}

export default ShipmentDetailPage
