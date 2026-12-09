'use client'

import { useCallback, useEffect, useState } from 'react'

import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Menu,
  MenuItem,
  Pagination,
  Tab,
  Tabs,
  Typography
} from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { sileo } from 'sileo'

import { useDebounce } from '@/hooks/useDebounce'
import Spinner from '@/components/spinner/Spinner'
import SearchBar from '@/components/search-bar/SearchBar'
import { ProductsTable } from '@/components/products/ui/ProductsTable/'
import { ProductForm } from '@/components/products/ui/ProductForm/ProductForm'
import { getProducts } from '@/services/orders/products.service'
import { ScreenWhereIsUSed } from '@/interfaces/common/Companies'
import { ProductFormEnum } from '@/interfaces/orders/Products'
import type { IProduct } from '@/interfaces/orders/Products'

// ============================================================
// Interfaces
// ============================================================

interface ModalSelectProductProps {
  viewModal: boolean
  setViewModal: (open: boolean) => void
  screenWhereIsUsed: ScreenWhereIsUSed
  setProductSelected: (product: IProduct | null) => void
}

// ============================================================
// Componente
// ============================================================

export const ModalSelectProduct = ({
                                     viewModal,
                                     setViewModal,
                                     setProductSelected
                                   }: ModalSelectProductProps) => {
  // Tab activo: 0 = Seleccionar, 1 = Crear nuevo
  const [activeTab, setActiveTab] = useState(0)

  // ─── Estado tab "Seleccionar" ───
  const [loading, setLoading] = useState(false)
  const [searchParam, setSearchParam] = useState('')
  const [products, setProducts] = useState<IProduct[]>([])
  const [pageSize, setPageSize] = useState(5)
  const [currentPage, setCurrentPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [temporalProduct, setTemporalProduct] = useState<IProduct | null>(null)
  const [pageSizeAnchor, setPageSizeAnchor] = useState<null | HTMLElement>(null)

  const debouncedSearch = useDebounce(searchParam, 1000)

  // ============================================================
  // Fetch productos
  // ============================================================

  const fetchProducts = useCallback(
    async (page: number, size: number) => {
      setLoading(true)

      try {
        const response = await getProducts(searchParam, page, size)

        setProducts(response.content)
        setTotalPages(response.totalPages)
      } catch {
        sileo.error({ title: 'Error', description: 'Error al cargar productos' })
      } finally {
        setLoading(false)
      }
    },
    [searchParam]
  )

  useEffect(() => {
    if (viewModal && activeTab === 0) {
      fetchProducts(0, pageSize)
      setCurrentPage(0)
    }
  }, [debouncedSearch, viewModal]) // eslint-disable-line react-hooks/exhaustive-deps

  // ============================================================
  // Handlers tab "Seleccionar"
  // ============================================================

  const handleChangePage = useCallback(
    (_: unknown, page: number) => {
      const zeroIndex = page - 1

      setCurrentPage(zeroIndex)
      fetchProducts(zeroIndex, pageSize)
    },
    [pageSize, fetchProducts]
  )

  const handleChangePageSize = useCallback(
    (size: number) => {
      setPageSize(size)
      setPageSizeAnchor(null)
      setCurrentPage(0)
      fetchProducts(0, size)
    },
    [fetchProducts]
  )

  const handleSelectProduct = useCallback(
    (product: IProduct) => {
      setProductSelected(product)
      setViewModal(false)
      setTemporalProduct(null)
      setSearchParam('')
    },
    [setProductSelected, setViewModal]
  )

  // ============================================================
  // Handler tab "Crear nuevo" — callback del ProductForm
  // ============================================================

  const handleProductCreated = useCallback(
    (product: IProduct) => {
      setProductSelected(product)
      setViewModal(false)
      setActiveTab(0)
      setSearchParam('')
    },
    [setProductSelected, setViewModal]
  )

  // ============================================================
  // Cerrar modal
  // ============================================================

  const handleClose = useCallback(() => {
    setViewModal(false)
    setProductSelected(null)
    setTemporalProduct(null)
    setSearchParam('')
    setActiveTab(0)
  }, [setViewModal, setProductSelected])

  // ============================================================
  // Render
  // ============================================================

  return (
    <Dialog
      open={viewModal}
      maxWidth='md'
      fullWidth
      disableEscapeKeyDown
      scroll='body'
      PaperProps={{ sx: { borderRadius: 3, overflow: 'hidden' } }}
    >
      {/* Header */}
      <DialogTitle
        component='div'
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pb: 0
        }}
      >
        <Typography variant='h6' fontWeight={600}>
          Productos
        </Typography>
        <IconButton size='small' onClick={handleClose}>
          <i className='tabler-x' />
        </IconButton>
      </DialogTitle>

      {/* Tabs */}
      <Box sx={{ px: 3 }}>
        <Tabs
          value={activeTab}
          onChange={(_, val) => setActiveTab(val)}
          sx={{
            '& .MuiTab-root': { textTransform: 'none', fontWeight: 500, fontSize: '0.9rem' }
          }}
        >
          <Tab icon={<i className='tabler-list-search' />} iconPosition='start' label='Seleccionar producto' />
          <Tab icon={<i className='tabler-plus' />} iconPosition='start' label='Crear nuevo' />
        </Tabs>
      </Box>

      <DialogContent dividers sx={{ minHeight: 400, pt: 3 }}>
        {loading && <Spinner />}

        {/* ==================== TAB 0: SELECCIONAR ==================== */}
        {activeTab === 0 && (
          <>
            <Box sx={{ mb: 3 }}>
              <SearchBar searchParam={searchParam} setSearchParam={setSearchParam} />
            </Box>

            <ProductsTable
              products={products}
              screenWhereIsUsed={ScreenWhereIsUSed.SHIPMENTS}
              productSelected={temporalProduct}
              setProductSelected={setTemporalProduct}
            />

            {/* Paginación */}
            {totalPages > 0 && (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  gap: 2,
                  mt: 3,
                  pt: 2,
                  borderTop: '1px solid',
                  borderColor: 'divider'
                }}
              >
                <Typography variant='body2' color='text.secondary'>
                  Filas por página:
                </Typography>
                <Button
                  size='small'
                  variant='outlined'
                  onClick={e => setPageSizeAnchor(e.currentTarget)}
                  sx={{ minWidth: 40 }}
                >
                  {pageSize}
                </Button>
                <Menu
                  anchorEl={pageSizeAnchor}
                  open={Boolean(pageSizeAnchor)}
                  onClose={() => setPageSizeAnchor(null)}
                >
                  {[5, 10, 15].map(size => (
                    <MenuItem key={size} onClick={() => handleChangePageSize(size)} selected={size === pageSize}>
                      {size}
                    </MenuItem>
                  ))}
                </Menu>

                <Pagination
                  count={totalPages}
                  page={currentPage + 1}
                  onChange={handleChangePage}
                  shape='rounded'
                  color='primary'
                  size='small'
                  siblingCount={0}
                />
              </Box>
            )}
          </>
        )}

        {/* ==================== TAB 1: CREAR NUEVO ==================== */}
        {activeTab === 1 && (
          <ProductForm
            action={ProductFormEnum.ADD_PRODUCT}
            embedded
            onSuccess={handleProductCreated}
            onCancel={handleClose}
          />
        )}
      </DialogContent>

      {/* ==================== ACTIONS ==================== */}
      <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
        <Button variant='tonal' color='secondary' onClick={handleClose}>
          Cancelar
        </Button>

        {activeTab === 0 && (
          <Button
            variant='contained'
            disabled={!temporalProduct}
            onClick={() => temporalProduct && handleSelectProduct(temporalProduct)}
          >
            Seleccionar
          </Button>
        )}

        {activeTab === 1 && (
          <LoadingButton
            variant='contained'
            type='submit'
            form='product-form'
          >
            Crear y seleccionar
          </LoadingButton>
        )}
      </DialogActions>
    </Dialog>
  )
}
