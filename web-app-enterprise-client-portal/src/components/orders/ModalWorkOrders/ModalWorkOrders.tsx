'use client'

import { useCallback, useEffect, useState } from 'react'

import { Box, Dialog, DialogContent, IconButton } from '@mui/material'
import { sileo } from 'sileo'

import Spinner from '@/components/spinner/Spinner'
import { WorkOrdersTable } from '@/components/orders/WorkOrdersTable'

import { getWorkOrders } from '@/services/orders/orders.service'
import { TypeFlowAction } from '@/interfaces/orders/Orders'
import type { WorkOrderSummary } from '@/interfaces/orders/Orders'
import type { ModalWorkOrdersProps } from '@/interfaces/orders/OrderForms'

export const ModalWorkOrders = ({
                                  openModal,
                                  setOpenModal,
                                  companyId,
                                  setNewWorkOrders
                                }: ModalWorkOrdersProps) => {
  const [workOrders, setWorkOrders] = useState<WorkOrderSummary[]>([])
  const [loading, setLoading] = useState(false)


  // ============================================================
  // Fetch de datos
  // ============================================================

  const fetchWorkOrders = useCallback(async () => {
    if (!companyId) {
      sileo.error({title: 'Error' , description: 'Debes seleccionar una compañía'})

      return
    }

    try {
      setLoading(true)

      const response = await getWorkOrders(companyId)

      setWorkOrders(response.content)
    } catch {
      sileo.error({title: 'Error',description: 'No se pudieron cargar las órdenes de trabajo'})
    } finally {
      setLoading(false)
    }
  }, [companyId])

  useEffect(() => {
    if (openModal) {
      fetchWorkOrders()
    }
  }, [openModal, fetchWorkOrders])

  // ============================================================
  // Handlers
  // ============================================================

  const handleClose = useCallback(() => {
    setOpenModal(false)
  }, [setOpenModal])

  const handleIncomingData = useCallback(
    (value: WorkOrderSummary[]) => {
      setOpenModal(false)
      setNewWorkOrders(value)
    },
    [setOpenModal, setNewWorkOrders]
  )

  // ============================================================
  // Render
  // ============================================================

  return (
    <Dialog open={openModal} maxWidth='lg' scroll='body' fullWidth>
      <DialogContent>
        {loading && <Spinner />}

        <IconButton
          size='small'
          sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
          onClick={handleClose}
        >
          <i className='tabler-x' />
        </IconButton>

        <Box sx={{ mt: 5, minHeight: '50vh' }}>
          <WorkOrdersTable
            workOrders={workOrders}
            handleNavigate={handleClose}
            handlePrev={handleClose}
            typeFlow={TypeFlowAction.GET}
            setPaymentOrders={handleIncomingData}
          />
        </Box>
      </DialogContent>
    </Dialog>
  )
}
