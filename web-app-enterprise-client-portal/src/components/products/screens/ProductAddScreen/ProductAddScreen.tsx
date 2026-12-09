'use client'

import { ProductForm } from '@/components/products'
import { ProductFormEnum } from '@/interfaces/orders/Products'

export const ProductAddScreen = () => {
  return <ProductForm action={ProductFormEnum.ADD_PRODUCT} />
}
