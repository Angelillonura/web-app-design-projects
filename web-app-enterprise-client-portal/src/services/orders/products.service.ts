import type { IProduct } from '@/interfaces/orders/Products'
import { del } from '@/services/server/api.service'

/**
 * Get all products with pagination and filter
 * @param filter - Search filter
 * @param page - Page number
 * @param size - Page size
 */
export async function getProducts(filter: string, page: number, size: number) {
  // let searchParam = ''

  // if (filter) {
  //   searchParam = `&filter=${filter}`
  // }

  //return await get(`/customer-product?page=${page}&size=${size}${searchParam}`)

  const queryParams = new URLSearchParams()

  if (filter) queryParams.append('filter', filter)
  queryParams.append('page', page.toString())
  queryParams.append('size', size.toString())
  const res = await fetch(`/api/products?${queryParams.toString()}`)

  if (!res.ok) {
    const error = await res.json()

    throw new Error(error.message)
  }

  return res.json()
}

/**
 * Create a new product
 * @param product - Product data
 */
export async function saveProduct(product: any) {
  //return await post('/customer-product', product)
  const res = await fetch('/api/products', {
    method: 'POST',
    body: JSON.stringify(product),
    headers: {
      'Content-Type': 'application/json'
    }
  })

  if (!res.ok) {
    const error = await res.json()

    throw new Error(error.message)
  }

  return res.json()
}

/**
 * Get product detail
 * @param customerProductId - Product ID
 */
export async function getProductDetail(customerProductId: string) {
  console.log('customerProductId', customerProductId)

  const res = await fetch(`/api/products/${customerProductId}/detail`)

  if (!res.ok) {
    const error = await res.json()

    throw new Error(error.message)
  }

  return res.json()
}

/**
 * Get product by ID
 * @param customerProductId - Product ID
 */
export async function getProductById(customerProductId: string): Promise<IProduct> {
  //return await get(`/customer-product/${customerProductId}`)
  const res = await fetch(`/api/products/${customerProductId}/detail`)

  if (!res.ok) {
    const error = await res.json()

    throw new Error(error.message)
  }

  return res.json()
}

/**
 * Update an existing product
 * @param product - Product data with customerProductId
 */
export async function updateProduct(product: any) {
  //return await put('/customer-product', product)

  const res = await fetch('/api/products', {
    method: 'PUT',
    body: JSON.stringify(product),
    headers: {
      'Content-Type': 'application/json'
    }
  })

  if (!res.ok) {
    const error = await res.json()

    throw new Error(error.message)
  }

  return res.json()
}

/**
 * Delete a product
 * @param customerProductId - Product ID
 */
export async function deleteProduct(customerProductId: string) {
  return await del(`/customer-product/${customerProductId}`)
}
