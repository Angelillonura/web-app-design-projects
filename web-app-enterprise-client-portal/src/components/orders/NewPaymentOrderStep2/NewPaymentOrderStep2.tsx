'use client'

import { useCallback, useEffect, useState } from 'react'

import { useParams, useRouter } from 'next/navigation'

import { Box, Stack, Typography } from '@mui/material'
import { sileo } from 'sileo'

import type { Locale } from '@configs/i18n'

import SearchBar from '@/components/search-bar/SearchBar'
import Spinner from '@/components/spinner/Spinner'
import { WorkOrdersTable } from '@/components/orders/WorkOrdersTable'

import { useDebounce } from '@/hooks/useDebounce'
import { getLocalizedUrl } from '@/utils/i18n'
import { getWorkOrders } from '@/services/orders/orders.service'

import { TypeFlowAction } from '@/interfaces/orders/Orders'
import type { WorkOrderSummary } from '@/interfaces/orders/Orders'
import type { NewPaymentOrderStep2Props } from '@/interfaces/orders/OrderForms'

export const NewPaymentOrderStep2 = ({ handlePrev, company }: NewPaymentOrderStep2Props) => {
  const [workOrders, setWorkOrders] = useState<WorkOrderSummary[]>([])
  const [originalWorkOrders, setOriginalWorkOrders] = useState<WorkOrderSummary[]>([])
  const [searchParam, setSearchParam] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const debouncedSearch = useDebounce(searchParam, 1000)
  const router = useRouter()
  const { lang: locale } = useParams()

  // ============================================================
  // Fetch de datos
  // ============================================================

  const fetchWorkOrders = useCallback(async () => {
    if (!company) {
      sileo.error({ title: 'Error', description: 'Debes seleccionar una compañía' })

      return
    }

    try {
      setLoading(true)
      setError(null)
      const response = await getWorkOrders(company.companyId)

      setWorkOrders(response.content)
      setOriginalWorkOrders(response.content)
    } catch (err) {
      setError(err as Error)
    } finally {
      setLoading(false)
    }
  }, [company])

  useEffect(() => {
    fetchWorkOrders()
  }, [fetchWorkOrders])

  // ============================================================
  // Filtro local por búsqueda
  // ============================================================

  useEffect(() => {
    if (!debouncedSearch) {
      setWorkOrders(originalWorkOrders)

      return
    }

    const filtered = originalWorkOrders.filter(item =>
      item.paymentReference
        ?.toString()
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase())
    )

    setWorkOrders(filtered)
  }, [debouncedSearch, originalWorkOrders])

  // ============================================================
  // Handlers
  // ============================================================

  const handleNavigate = useCallback(() => {
    router.push(getLocalizedUrl('/orders/payment-orders', locale as Locale))
  }, [router, locale])

  if (error) throw error

  // ============================================================
  // Render
  // ============================================================

  return (
    <Box sx={{ width: '100%' }}>
      {loading && <Spinner />}

      <Stack spacing={4}>
        {/* Búsqueda */}
        <Box>
          <Typography variant='subtitle2' sx={{ mb: 1, color: 'text.secondary' }}>
            Busca y selecciona las órdenes a pagar:
          </Typography>
          <SearchBar searchParam={searchParam} setSearchParam={setSearchParam} />
        </Box>

        <Box sx={{ minHeight: '50vh', width: '100%', overflowX: 'auto' }}>
          <WorkOrdersTable
            workOrders={workOrders}
            handleNavigate={handleNavigate}
            handlePrev={handlePrev}
            typeFlow={TypeFlowAction.ADD}
          />
        </Box>
      </Stack>
    </Box>
  )
}
