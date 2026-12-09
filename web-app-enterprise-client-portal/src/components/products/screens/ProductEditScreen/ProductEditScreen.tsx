'use client'

import { ProductForm } from '@/components/products'
import { ProductFormEnum } from '@/interfaces/orders/Products'

interface ProductEditScreenProps {
  id: string
}

export const ProductEditScreen = ({ id }: ProductEditScreenProps) => {
  return <ProductForm action={ProductFormEnum.EDIT_PRODUCT} id={id} />
}
