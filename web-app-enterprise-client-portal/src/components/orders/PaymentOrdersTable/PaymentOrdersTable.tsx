'use client'

import { useMemo } from 'react'

import { useRouter, useParams } from 'next/navigation'

import { AvatarGroup, Button, Chip, Stack, Tooltip, Typography } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import type { GridColDef, GridCellParams } from '@mui/x-data-grid'
import dayjs from 'dayjs'

import type { Locale } from '@configs/i18n'

import CustomAvatar from '@/@core/components/mui/Avatar'
import { formatNumber } from '@/@core/utils/UtilitiesCmp'
import { getLocalizedUrl } from '@/utils/i18n'

import {
  paymentStatusLabel,
  paymentStatusColor
} from '@/interfaces/orders/Orders'
import type { PaymentOrder } from '@/interfaces/orders/Orders'
import type { PaymentOrdersTableProps } from '@/interfaces/orders/OrderForms'

// ============================================================
// Estilos — gradiente idéntico a CompaniesTable
// ============================================================

const TABLE_SX = {
  border: '1px solid var(--mui-palette-divider) !important',
  borderRadius: '12px !important',
  overflow: 'hidden',
  boxShadow: 'var(--mui-customShadows-xs)',

  // Header — gradiente primary como CompaniesTable
  '& .MuiDataGrid-columnHeaders': {
    background: 'linear-gradient(135deg, var(--mui-palette-primary-main) 0%, var(--mui-palette-primary-dark) 100%) !important',
    borderBottom: 'none !important',
    minHeight: '48px !important'
  },
  '& .MuiDataGrid-columnHeader': {
    background: 'transparent !important'
  },
  '& .MuiDataGrid-columnHeaderTitle': {
    fontWeight: '600 !important',
    fontSize: '0.875rem !important',
    color: 'var(--mui-palette-primary-contrastText) !important',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.5px !important'
  },

  // Separador de columnas
  '& .MuiDataGrid-columnSeparator': {
    display: 'none !important'
  },

  // Filas
  '& .MuiDataGrid-row': {
    transition: 'all 0.2s ease-in-out !important',
    '&:nth-of-type(even)': {
      backgroundColor: '#f8fafc !important'
    },
    '&:hover': {
      backgroundColor: 'var(--mui-palette-action-hover) !important'
    }
  },

  // Celdas
  '& .MuiDataGrid-cell': {
    borderBottom: '1px solid var(--mui-palette-divider) !important',
    display: 'flex',
    alignItems: 'center',
    padding: '12px 16px !important',
    fontSize: '0.8125rem !important',
    '&:focus, &:focus-within': {
      outline: 'none !important'
    }
  },

  // Quitar outline del header
  '& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within': {
    outline: 'none !important'
  },

  // Footer oculto (paginación la maneja AppPagination)
  '& .MuiDataGrid-footerContainer': {
    display: 'none !important'
  },

  // Sin resultados
  '& .MuiDataGrid-overlayWrapper': {
    minHeight: '200px !important'
  }
} as const

// ============================================================
// Helpers
// ============================================================

const NoResultsOverlay = () => (
  <Stack height='100%' alignItems='center' justifyContent='center' spacing={1}>
    <i className='tabler-database-off' style={{ fontSize: 40, opacity: 0.3 }} />
    <Typography color='text.secondary'>No se encontraron registros</Typography>
  </Stack>
)

// ============================================================
// Componente principal
// ============================================================

export const PaymentOrdersTable = ({ paymentOrders }: PaymentOrdersTableProps) => {
  const router = useRouter()
  const { lang: locale } = useParams()

  const handleNavigate = (id: string) => {
    router.push(getLocalizedUrl(`/orders/payment-detail/${id}`, locale as Locale))
  }

  const columns: GridColDef[] = useMemo(() => [
    {
      field: 'companyName',
      flex: 1,
      headerName: 'Compañía',
      renderCell: ({ row }: GridCellParams) => (
        <Typography variant='body2' fontWeight={500}>
          {(row as PaymentOrder).shipments[0]?.companyName ?? 'N/A'}
        </Typography>
      )
    },
    {
      field: 'reference',
      flex: 1,
      headerName: 'Referencia',
      renderCell: ({ row }: GridCellParams) => (
        <Typography variant='body2' fontWeight={600}>
          {(row as PaymentOrder).reference}
        </Typography>
      )
    },
    {
      field: 'lastUpdate',
      flex: 1,
      headerName: 'Fecha de creación',
      renderCell: ({ row }: GridCellParams) => (
        <Typography variant='body2'>
          {dayjs((row as PaymentOrder).lastUpdate).format('DD/MM/YYYY')}
        </Typography>
      )
    },
    {
      field: 'amount',
      flex: 1,
      headerName: 'Monto',
      renderCell: ({ row }: GridCellParams) => (
        <Typography variant='body2' fontWeight={600} color='primary'>
          {`$${formatNumber((row as PaymentOrder).amount)} MXN`}
        </Typography>
      )
    },
    {
      field: 'paymentOrderStatus',
      flex: 1,
      headerName: 'Estatus',
      renderCell: ({ row }: GridCellParams) => {
        const order = row as PaymentOrder

        return (
          <Chip
            label={paymentStatusLabel[order.paymentOrderStatus]}
            color={paymentStatusColor[order.paymentOrderStatus]}
            variant='tonal'
            size='small'
          />
        )
      }
    },
    {
      field: 'shipments',
      flex: 1,
      headerName: 'N° de órdenes',
      renderCell: ({ row }: GridCellParams) => {
        const order = row as PaymentOrder

        return (
          <AvatarGroup max={4} className='flex items-center pull-up'>
            {order.shipments.map((shipment, index) => (
              <Tooltip key={index} title={shipment.material || 'No registrado'}>
                <CustomAvatar src={shipment.urlTruck as string} size={30} />
              </Tooltip>
            ))}
          </AvatarGroup>
        )
      }
    },
    {
      field: 'paymentOrderId',
      flex: 1,
      headerName: 'Acción',
      renderCell: ({ row }: GridCellParams) => (
        <Button
          variant='tonal'
          color='primary'
          size='small'
          onClick={() => handleNavigate((row as PaymentOrder).paymentOrderId)}
          endIcon={<i className='tabler-eye' />}
        >
          Detalle
        </Button>
      )
    }
  ], [])

  return (
    <DataGrid
      autoHeight
      rows={paymentOrders}
      columns={columns}
      getRowId={(row: PaymentOrder) => row.paymentOrderId}
      hideFooter
      disableColumnMenu
      disableColumnFilter
      disableRowSelectionOnClick
      disableColumnSelector
      slots={{ noRowsOverlay: NoResultsOverlay }}
      sx={TABLE_SX}
      localeText={{
        noRowsLabel: 'No se encontraron registros',
        footerRowSelected: (count: number) => `${count} orden seleccionada`
      }}
    />
  )
}
