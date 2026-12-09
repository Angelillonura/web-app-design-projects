'use client'

import { useEffect, useState, useCallback } from 'react'

import { useRouter, useParams } from 'next/navigation'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Pagination from '@mui/material/Pagination'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import Typography from '@mui/material/Typography'

// Component Imports
import { ProductsTable, ProductDetailModal } from '@/components/products'
import SearchBar from '@/components/search-bar/SearchBar'
import Spinner from '@/components/spinner/Spinner'

// Service Imports
import { getProducts } from '@/services/orders/products.service'

// Type Imports
import type { IProduct } from '@/interfaces/orders/Products'
import { ScreenWhereIsUSed } from '@/interfaces/common/Companies'

// Utils
import { getLocalizedUrl } from '@/utils/i18n'

// Hook for debouncing
import { useDebounce } from '@/hooks/useDebounce'

export const ProductsListScreen = () => {
  // States
  const [products, setProducts] = useState<IProduct[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null)
  const [viewModal, setViewModal] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  // Pagination states
  const [page, setPage] = useState<number>(1) // MUI Pagination starts at 1
  const [pageSize, setPageSize] = useState<number>(10)
  const [totalPages, setTotalPages] = useState<number>(0)
  const [totalElements, setTotalElements] = useState<number>(0)

  // Hooks
  const router = useRouter()
  const params = useParams()
  const { lang: locale } = params

  // Debounce search term to avoid excessive API calls
  const debouncedSearchTerm = useDebounce(searchTerm, 500)

  const fetchProducts = useCallback(async () => {
    setLoading(true)

    try {
      // API expects 0-indexed pages
      const response: any = await getProducts(debouncedSearchTerm, page - 1, pageSize)

      // Extract products array from paginated response
      const productsData = response?.content || []
      const total = response?.totalPages || 0
      const totalElems = response?.totalElements || 0

      setProducts(productsData)
      setTotalPages(total)
      setTotalElements(totalElems)
    } catch (error) {
      console.error('Error fetching products:', error)
      setProducts([])
      setTotalPages(0)
      setTotalElements(0)
      setError(error instanceof Error ? error.message : 'Error al cargar los productos')
    } finally {
      setLoading(false)
    }
  }, [debouncedSearchTerm, page, pageSize])

  // Fetch products when page, pageSize, or search term changes
  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  // Reset to page 1 when search term changes
  useEffect(() => {
    if (debouncedSearchTerm !== undefined) {
      setPage(1)
    }
  }, [debouncedSearchTerm])

  // Handle page change
  const handlePageChange = (_event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value)
  }

  // Handle page size change
  const handlePageSizeChange = (event: any) => {
    setPageSize(event.target.value)
    setPage(1) // Reset to first page when changing page size
  }

  // Handle navigation to add product page
  const handleAddProduct = () => {
    const addProductUrl = getLocalizedUrl('/products/add', locale as string)

    router.push(addProductUrl)
  }

  // Handle product row click to open detail modal
  const handleProductClick = (productId: string) => {
    setSelectedProductId(productId)
    setViewModal(true)
  }

  // Handle refresh after product update
  const handleRefresh = () => {
    fetchProducts()
  }

  // Estados de error
  if (error) {
    throw error;
  }

  return (
    <>
      {loading && <Spinner />}
      <Card>
        <CardHeader title='Listado de productos' className='pbe-0' />
        <CardContent>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12 }}>
              <Box
                sx={{
                  display: 'flex',
                  gap: 2,
                  alignItems: 'center',
                  flexWrap: { xs: 'wrap', sm: 'nowrap' }
                }}
              >
                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 auto' }, minWidth: { sm: '300px' } }}>
                  <SearchBar
                    searchParam={searchTerm}
                    setSearchParam={setSearchTerm}
                    placeholder='Buscar por nombre, alias o clave...'
                  />
                </Box>
                <Button
                  variant='contained'
                  onClick={handleAddProduct}
                  startIcon={<i className='tabler-plus' />}
                  sx={{
                    whiteSpace: 'nowrap',
                    minWidth: 'fit-content',
                    height: '40px',
                    textTransform: 'none',
                    fontWeight: 600,
                    borderRadius: '8px',
                    boxShadow: 'var(--mui-customShadows-primary-sm)',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      boxShadow: 'var(--mui-customShadows-primary-md)',
                      transform: 'translateY(-2px)'
                    }
                  }}
                >
                  Agregar producto
                </Button>
              </Box>
            </Grid>

            {/* Products table */}
            <Grid size={{ xs: 12 }}>
              <ProductsTable
                products={products}
                screenWhereIsUsed={ScreenWhereIsUSed.PRODUCT_LIST}
                onProductClick={handleProductClick}
              />
            </Grid>

            {/* Pagination */}
            {!loading && products.length > 0 && totalPages > 0 && (
              <Grid size={{ xs: 12 }}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 2,
                    mt: 2,
                    pt: 2,
                    borderTop: '1px solid',
                    borderColor: 'divider'
                  }}
                >
                  {/* Page size selector */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Typography variant='body2' color='text.secondary' sx={{ fontWeight: 500 }}>
                      Tamaño Pag.
                    </Typography>
                    <Select
                      value={pageSize}
                      onChange={handlePageSizeChange}
                      size='small'
                      sx={{
                        minWidth: 65,
                        height: 32,
                        '& .MuiSelect-select': {
                          py: 0.5,
                          px: 1.5,
                          fontSize: '0.875rem'
                        },
                        '& .MuiOutlinedInput-notchedOutline': {
                          borderColor: 'divider'
                        }
                      }}
                    >
                      <MenuItem value={5}>5</MenuItem>
                      <MenuItem value={10}>10</MenuItem>
                      <MenuItem value={15}>15</MenuItem>
                    </Select>
                  </Box>

                  {/* Center: Total info and current page */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Typography variant='body2' color='text.secondary'>
                      {`Mostrando ${products.length} de ${totalElements} productos`}
                    </Typography>
                    <Typography variant='body2' color='text.primary' sx={{ fontWeight: 600 }}>
                      Página {page} de {totalPages}
                    </Typography>
                  </Box>

                  {/* Pagination controls */}
                  <Pagination
                    count={totalPages}
                    page={page}
                    onChange={handlePageChange}
                    color='primary'
                    shape='rounded'
                    showFirstButton
                    showLastButton
                    size='small'
                  />
                </Box>
              </Grid>
            )}
          </Grid>
        </CardContent>
      </Card>

      {/* Product Detail Modal */}
      <ProductDetailModal
        viewModal={viewModal}
        setViewModal={setViewModal}
        customerProductId={selectedProductId}
        setCustomerProductId={setSelectedProductId}
        onRefresh={handleRefresh}
      />
    </>
  )
}
