'use client'

import { useMemo } from 'react'

// MUI Imports
import Paper from '@mui/material/Paper'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'

// Type Imports
import type { IProduct, IProductTableProp } from '@/interfaces/orders/Products'
import { ScreenWhereIsUSed } from '@/interfaces/common/Companies'

// Styles
import './ProductsTable.css'

export const ProductsTable = ({
  products,
  screenWhereIsUsed,
  productSelected,
  setProductSelected,
  onProductClick
}: IProductTableProp & { onProductClick?: (productId: string) => void }) => {
  // Check if products list is empty
  const isEmpty = useMemo(() => !products || products.length === 0, [products])

  // Handle row click
  const handleRowClick = (product: IProduct) => {
    if (screenWhereIsUsed === ScreenWhereIsUSed.SHIPMENTS && setProductSelected) {
      setProductSelected(product)
    } else if (screenWhereIsUsed === ScreenWhereIsUSed.PRODUCT_LIST && onProductClick) {
      onProductClick(product.customerProductId)
    }
  }

  // Check if row is selected
  const isRowSelected = (product: IProduct) => {
    return screenWhereIsUsed === ScreenWhereIsUSed.SHIPMENTS && productSelected?.customerProductId === product.customerProductId
  }

  if (isEmpty) {
    return (
      <Box className='products-table-empty-state'>
        <i className='tabler-package-off' style={{ fontSize: '3rem', color: 'var(--mui-palette-text-disabled)' }} />
        <Typography variant='h6' color='text.secondary'>
          No hay productos disponibles
        </Typography>
        <Typography variant='body2' color='text.disabled'>
          {screenWhereIsUsed === ScreenWhereIsUSed.PRODUCT_LIST
            ? 'Comienza agregando tu primer producto'
            : 'No tienes productos para seleccionar'}
        </Typography>
      </Box>
    )
  }

  return (
    <TableContainer
      component={Paper}
      className='products-table-container'
      sx={{
        borderRadius: '12px',
        overflow: 'hidden'
      }}
    >
      <Table>
        <TableHead className='products-table-header'>
          <TableRow>
            <TableCell
              sx={{
                fontWeight: 600,
                textTransform: 'uppercase',
                fontSize: '0.875rem',
                color: 'primary.contrastText',
                borderBottom: 'none'
              }}
            >
              Nombre
            </TableCell>
            <TableCell
              sx={{
                fontWeight: 600,
                textTransform: 'uppercase',
                fontSize: '0.875rem',
                color: 'primary.contrastText',
                borderBottom: 'none'
              }}
            >
              Dimensiones
            </TableCell>
            <TableCell
              sx={{
                fontWeight: 600,
                textTransform: 'uppercase',
                fontSize: '0.875rem',
                color: 'primary.contrastText',
                borderBottom: 'none'
              }}
            >
              Alias
            </TableCell>
            <TableCell
              sx={{
                fontWeight: 600,
                textTransform: 'uppercase',
                fontSize: '0.875rem',
                color: 'primary.contrastText',
                borderBottom: 'none'
              }}
            >
              Clave unidad
            </TableCell>
            <TableCell
              sx={{
                fontWeight: 600,
                textTransform: 'uppercase',
                fontSize: '0.875rem',
                color: 'primary.contrastText',
                borderBottom: 'none'
              }}
            >
              Clave prod...
            </TableCell>
            <TableCell
              sx={{
                fontWeight: 600,
                textTransform: 'uppercase',
                fontSize: '0.875rem',
                color: 'primary.contrastText',
                borderBottom: 'none',
                textAlign: 'center'
              }}
            >
              Acción
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map(product => {
            const isSelected = isRowSelected(product)
            const dimensions = `${product.heigth || 0} m x ${product.width || 0} m x ${product.high || 0} m`

            return (
              <TableRow
                key={product.customerProductId}
                className={`products-table-row ${isSelected ? 'selected' : ''}`}
                onClick={() => handleRowClick(product)}
                sx={{
                  cursor: 'pointer',
                  backgroundColor: isSelected ? 'action.selected' : 'inherit',
                  '&:hover': {
                    backgroundColor: isSelected ? 'action.selected' : 'action.hover'
                  },
                  transition: 'all 0.2s ease'
                }}
              >
                <TableCell className='products-table-cell'>
                  <Typography variant='body2' fontWeight={500}>
                    {product.name || 'Sin nombre'}
                  </Typography>
                </TableCell>
                <TableCell className='products-table-cell'>
                  <Typography variant='body2' color='text.secondary'>
                    {dimensions}
                  </Typography>
                </TableCell>
                <TableCell className='products-table-cell'>
                  <Typography variant='body2' color='text.secondary'>
                    {product.alias || '-'}
                  </Typography>
                </TableCell>
                <TableCell className='products-table-cell'>
                  <Typography variant='body2' fontFamily='monospace' fontWeight={500}>
                    {product.unitKey || '-'}
                  </Typography>
                </TableCell>
                <TableCell className='products-table-cell'>
                  <Typography variant='body2' fontFamily='monospace' color='text.secondary'>
                    {product.productKey || '-'}
                  </Typography>
                </TableCell>
                <TableCell className='products-table-cell' sx={{ textAlign: 'center' }}>
                  {screenWhereIsUsed === ScreenWhereIsUSed.PRODUCT_LIST && (
                    <Chip
                      label='Detalle'
                      size='small'
                      variant='outlined'
                      color='primary'
                      sx={{
                        fontWeight: 500,
                        cursor: 'pointer',
                        '&:hover': {
                          backgroundColor: 'primary.main',
                          color: 'primary.contrastText'
                        }
                      }}
                    />
                  )}
                  {screenWhereIsUsed === ScreenWhereIsUSed.SHIPMENTS && isSelected && (
                    <Chip label='Seleccionado' size='small' color='success' />
                  )}
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
