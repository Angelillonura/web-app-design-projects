import { ProductEditScreen } from '@/components/products'

const ProductEditPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params

  return <ProductEditScreen id={id} />
}

export default ProductEditPage
