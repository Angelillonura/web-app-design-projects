'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'

import { Box, Button, Checkbox, Stack, Tooltip, Typography } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import type { GridColDef, GridCellParams } from '@mui/x-data-grid'
import { sileo } from 'sileo'
import dayjs from 'dayjs'

import CustomAvatar from '@/@core/components/mui/Avatar'
import DirectionalIcon from '@/components/DirectionalIcon'
import ModalAction from '@/components/ModalAction'
import Spinner from '@/components/spinner/Spinner'

import { formatNumber, getAddress } from '@/@core/utils/UtilitiesCmp'
import { createPaymentOrder, updatePaymentOrder } from '@/services/orders/orders.service'
import {
  PaymentStatusEnum,
  TypeFlowAction,
  paymentStatusLabel
} from '@/interfaces/orders/Orders'
import type { WorkOrderSummary } from '@/interfaces/orders/Orders'
import type { WorkOrdersTableProps } from '@/interfaces/orders/OrderForms'
import type { CreatePaymentOrderDTO, UpdatePaymentOrderDTO } from '@/interfaces/orders/OrderForms'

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

  // Footer oculto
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

const getAvatar = (url: string | null) => {
  if (!url) return null

  return <CustomAvatar src={url} skin='light' size={34} />
}

const NoResultsOverlay = () => (
  <Stack height='100%' alignItems='center' justifyContent='center' spacing={1}>
    <i className='tabler-database-off' style={{ fontSize: 40, opacity: 0.3 }} />
    <Typography color='text.secondary'>No se encontraron registros</Typography>
  </Stack>
)

// ============================================================
// Componente principal
// ============================================================

export const WorkOrdersTable = ({
                                  workOrders,
                                  handleNavigate,
                                  handlePrev,
                                  typeFlow,
                                  setPaymentOrders,
                                  paymentOrderId,
                                  paymentDetail
                                }: WorkOrdersTableProps) => {
  const [loading, setLoading] = useState(false)
  const [openModal, setOpenModal] = useState(false)
  const [selectedOrders, setSelectedOrders] = useState<WorkOrderSummary[]>([])
  const [selectedOrderToRemove, setSelectedOrderToRemove] = useState<WorkOrderSummary | null>(null)

  useEffect(() => {
    if (typeFlow === TypeFlowAction.EDIT) {
      setSelectedOrders(workOrders)
    }
  }, [workOrders, typeFlow])

  const totalCost = useMemo(
    () => selectedOrders.reduce((sum, order) => sum + order.suggestedCost, 0),
    [selectedOrders]
  )

  const isOrderSelected = useCallback(
    (row: WorkOrderSummary) =>
      selectedOrders.some(order => order.shipmentId === row.shipmentId),
    [selectedOrders]
  )

  const handleCheckboxChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>, row: WorkOrderSummary) => {
      setSelectedOrders(prev => {
        if (event.target.checked) {
          return prev.some(o => o.shipmentId === row.shipmentId) ? prev : [...prev, row]
        }

        return prev.filter(o => o.shipmentId !== row.shipmentId)
      })
    },
    []
  )

  const handleDeleteClick = useCallback((order: WorkOrderSummary) => {
    setSelectedOrderToRemove(order)
    setOpenModal(true)
  }, [])

  const removeOrderWork = useCallback(
    (order: WorkOrderSummary) => {
      if (!paymentDetail) return

      if (paymentDetail.paymentOrderStatus !== PaymentStatusEnum.PENDING) {
        sileo.error({
          title: 'No se puede modificar',
          description: `La orden de pago está en estatus: ${paymentStatusLabel[paymentDetail.paymentOrderStatus]}`
        })

        return
      }

      // Solo notificar al parent — él decide si eliminar o no
      setPaymentOrders?.([order])
    },
    [paymentDetail, setPaymentOrders]
  )

  const buildFormData = useCallback((): CreatePaymentOrderDTO => {
    return {
      amount: totalCost,
      shipmentIds: selectedOrders.map(order => order.shipmentId)
    }
  }, [totalCost, selectedOrders])

  const validateAndSubmit = useCallback(async () => {
    if (selectedOrders.length === 0) {
      sileo.warning({ title: 'Sin selección', description: 'Debes seleccionar órdenes de trabajo' })

      return
    }

    if (totalCost <= 0) {
      sileo.warning({ title: 'Monto inválido', description: 'El monto total debe ser mayor a $0 MXN' })

      return
    }

    if (typeFlow === TypeFlowAction.GET) {
      setPaymentOrders?.(selectedOrders)

      return
    }

    if (typeFlow === TypeFlowAction.ADD) {
      try {
        setLoading(true)
        const data = buildFormData()

        await createPaymentOrder(data)
        sileo.success({ title: 'Orden creada', description: 'Orden de pago creada exitosamente' })
        handleNavigate()
      } catch {
        sileo.error({ title: 'Error', description: 'Error al crear la orden de pago' })
      } finally {
        setLoading(false)
      }

      return
    }

    if (typeFlow === TypeFlowAction.EDIT) {
      if (paymentDetail?.paymentOrderStatus !== PaymentStatusEnum.PENDING) {
        sileo.error({
          title: 'No se puede modificar',
          description: `La orden de pago está en estatus: ${paymentStatusLabel[paymentDetail?.paymentOrderStatus as PaymentStatusEnum]}`
        })

        return
      }

      if (!paymentOrderId) {
        sileo.warning({ title: 'Sin selección', description: 'Selecciona una orden de pago' })

        return
      }

      try {
        setLoading(true)

        const data: UpdatePaymentOrderDTO = {
          paymentOrderId,
          ...buildFormData()
        }

        await updatePaymentOrder(data)
        sileo.success({ title: 'Orden actualizada', description: 'Orden de pago actualizada exitosamente' })
        handleNavigate()
      } catch {
        sileo.error({ title: 'Error', description: 'Error al actualizar la orden de pago' })
      } finally {
        setLoading(false)
      }
    }
  }, [
    selectedOrders, totalCost, typeFlow, paymentOrderId,
    paymentDetail, buildFormData, handleNavigate, setPaymentOrders
  ])

  const baseColumns: GridColDef[] = useMemo(() => [
    {
      field: 'reference',
      flex: 1,
      headerName: 'Referencia',
      renderCell: ({ row }: GridCellParams) => (
        <Typography variant='body2' fontWeight={500}>{(row as WorkOrderSummary).paymentReference}</Typography>
      )
    },
    {
      field: 'origin',
      flex: 1,
      headerName: 'Origen',
      renderCell: ({ row }: GridCellParams) => {
        const address = getAddress((row as WorkOrderSummary).address, 'ORIGEN')

        return (
          <Tooltip title={address}>
            <Typography variant='body2' noWrap sx={{ maxWidth: 200 }}>{address}</Typography>
          </Tooltip>
        )
      }
    },
    {
      field: 'destiny',
      flex: 1,
      headerName: 'Destino',
      renderCell: ({ row }: GridCellParams) => {
        const address = getAddress((row as WorkOrderSummary).address, 'DESTINO')

        return (
          <Tooltip title={address}>
            <Typography variant='body2' noWrap sx={{ maxWidth: 200 }}>{address}</Typography>
          </Tooltip>
        )
      }
    },
    {
      field: 'shipmentDateStart',
      flex: 1,
      headerName: 'Fecha de inicio',
      renderCell: ({ row }: GridCellParams) => (
        <Typography variant='body2'>{dayjs((row as WorkOrderSummary).shipmentDateStart).format('DD/MM/YYYY')}</Typography>
      )
    },
    {
      field: 'shipmentDateEnd',
      flex: 1,
      headerName: 'Fecha fin',
      renderCell: ({ row }: GridCellParams) => (
        <Typography variant='body2'>{dayjs((row as WorkOrderSummary).shipmentDateEnd).format('DD/MM/YYYY')}</Typography>
      )
    },
    {
      field: 'material',
      flex: 1,
      headerName: 'Materiales',
      renderCell: ({ row }: GridCellParams) => (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
          <Tooltip title={(row as WorkOrderSummary).material}>
            <i className='tabler-clipboard-list' />
          </Tooltip>
        </Box>
      )
    },
    {
      field: 'amount',
      flex: 1,
      headerName: 'Monto',
      renderCell: ({ row }: GridCellParams) => (
        <Typography variant='body2' fontWeight={600} color='primary'>
          {`$${formatNumber((row as WorkOrderSummary).suggestedCost)} MXN`}
        </Typography>
      )
    }
  ], [])

  const columns: GridColDef[] = useMemo(() => {
    if (typeFlow === TypeFlowAction.ADD || typeFlow === TypeFlowAction.GET) {
      const checkboxColumn: GridColDef = {
        field: 'selection',
        flex: 1,
        headerName: 'Acción',
        renderCell: ({ row }: GridCellParams) => {
          const workOrder = row as WorkOrderSummary

          return (
            <div className='flex items-center gap-3'>
              <Checkbox
                checked={isOrderSelected(workOrder)}
                color='primary'
                onChange={e => handleCheckboxChange(e, workOrder)}
              />
              {getAvatar(workOrder.urlTruck)}
            </div>
          )
        }
      }

      return [checkboxColumn, ...baseColumns]
    }

    const deleteColumn: GridColDef = {
      field: 'actions',
      flex: 1,
      headerName: 'Acción',
      renderCell: ({ row }: GridCellParams) => {
        const isOnlyOne = (typeFlow === TypeFlowAction.EDIT ? selectedOrders : workOrders).length <= 1
        const isDisabled = paymentDetail?.paymentOrderStatus !== PaymentStatusEnum.PENDING || isOnlyOne

        return (
          <Button
            disabled={isDisabled}
            variant='outlined'
            color='error'
            size='small'
            startIcon={<i className='tabler-trash' />}
            onClick={() => handleDeleteClick(row as WorkOrderSummary)}
          >
            Eliminar
          </Button>
        )
      }
    }

    return [...baseColumns, deleteColumn]
  }, [typeFlow, baseColumns, isOrderSelected, handleCheckboxChange, handleDeleteClick, paymentDetail, selectedOrders, workOrders])

  return (
    <>
      {loading && <Spinner />}

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
          p: 2,
          borderRadius: 2,
          backgroundColor: '#f8fafc',
          border: '1px solid var(--mui-palette-divider)'
        }}
      >
        <Typography variant='h6'>Monto total:</Typography>
        <Typography variant='h5' color='primary' fontWeight={700}>
          {`$${formatNumber(totalCost)} MXN`}
        </Typography>
      </Box>

      <DataGrid
        autoHeight
        rows={typeFlow !== TypeFlowAction.EDIT ? workOrders : selectedOrders}
        columns={columns}
        getRowId={(row: WorkOrderSummary) => row.shipmentId}
        hideFooter
        disableColumnMenu
        disableColumnFilter
        disableRowSelectionOnClick
        disableColumnSelector
        slots={{ noRowsOverlay: NoResultsOverlay }}
        sx={TABLE_SX}
        localeText={{
          noRowsLabel: 'No se encontraron registros',
          footerRowSelected: count => `${count} orden seleccionada`
        }}
      />

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
        <Button
          variant='tonal'
          color='secondary'
          onClick={handlePrev}
          startIcon={<DirectionalIcon ltrIconClass='tabler-arrow-left' rtlIconClass='tabler-arrow-right' />}
        >
          Regresar
        </Button>
        <Button
          variant='contained'
          onClick={validateAndSubmit}
          endIcon={<DirectionalIcon ltrIconClass='tabler-arrow-right' rtlIconClass='tabler-arrow-left' />}
        >
          {typeFlow === TypeFlowAction.ADD ? 'Guardar' : 'Actualizar'}
        </Button>
      </Box>

      {selectedOrderToRemove && (
        <ModalAction
          openModal={openModal}
          setOpenModal={setOpenModal}
          onConfirm={() => removeOrderWork(selectedOrderToRemove)}
        />
      )}
    </>
  )
}
