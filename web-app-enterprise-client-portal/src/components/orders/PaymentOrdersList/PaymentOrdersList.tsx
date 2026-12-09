'use client'

import { forwardRef, useCallback, useEffect, useState } from 'react'

import { useRouter, useParams } from 'next/navigation'

import { Box, Button, Grid, Typography } from '@mui/material'
import dayjs from 'dayjs'

import type { TextFieldProps } from '@mui/material/TextField'

import type { Locale } from '@configs/i18n'

import CustomTextField from '@/@core/components/mui/TextField'
import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'
import AppPagination from '@/components/pagination/AppPagination'
import SearchBar from '@/components/search-bar/SearchBar'
import Spinner from '@/components/spinner/Spinner'
import { PaymentOrdersTable } from '@/components/orders/PaymentOrdersTable'

import { useDebounce } from '@/hooks/useDebounce'
import { getLocalizedUrl } from '@/utils/i18n'
import { getPaymentOrdersList } from '@/services/orders/orders.service'

import type { PaymentOrder } from '@/interfaces/orders/Orders'
import { defaultDateRange } from '@/interfaces/orders/OrderForms'
import type { DateRangeFilter } from '@/interfaces/orders/OrderForms'

// ============================================================
// DatePicker input — definido FUERA del componente
// ============================================================

interface PickerInputProps extends Omit<TextFieldProps, 'label'> {
  label?: string
  error?: boolean
}

const PickerInput = forwardRef<HTMLInputElement, PickerInputProps>((props, ref) => (
  <CustomTextField
    inputRef={ref}
    fullWidth
    {...props}
    label={props.label || ''}
    className='is-full'
    error={props.error}
  />
))

PickerInput.displayName = 'PickerInput'

// ============================================================
// Componente principal
// ============================================================

export const PaymentOrdersList = () => {
  // Estado de datos
  const [paymentOrders, setPaymentOrders] = useState<PaymentOrder[]>([])
  const [pageSize, setPageSize] = useState(5)
  const [currentPage, setCurrentPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)

  // Estado de filtros
  const [dateRange, setDateRange] = useState<DateRangeFilter>(defaultDateRange)
  const [searchParam, setSearchParam] = useState('')
  const debouncedSearch = useDebounce(searchParam, 1000)

  // Estado de UI
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const router = useRouter()
  const { lang: locale } = useParams()

  // ============================================================
  // Fetch de datos
  // ============================================================

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await getPaymentOrdersList(
        currentPage,
        pageSize,
        dayjs(dateRange.startDate).format('YYYY-MM-DD'),
        dayjs(dateRange.endDate).format('YYYY-MM-DD'),
        debouncedSearch
      )

      setPaymentOrders(response.content)
      setTotalPages(response.totalPages)
    } catch {
      setError('Error al cargar las órdenes de pago')
      setPaymentOrders([])
      setTotalPages(0)
    } finally {
      setLoading(false)
    }
  }, [currentPage, pageSize, dateRange.startDate, dateRange.endDate, debouncedSearch])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  // ============================================================
  // Handlers
  // ============================================================

  const handleChangePageSize = useCallback((value: number) => {
    setPageSize(value)
    setCurrentPage(0)
  }, [])

  const handleChangePage = useCallback((value: number) => {
    setCurrentPage(value === 1 ? 0 : value - 1)
  }, [])

  const handleStartDateChange = useCallback((date: Date | null) => {
    if (!date) return

    setDateRange(prev => ({
      startDate: new Date(date),
      endDate: date > prev.endDate ? new Date(date) : prev.endDate
    }))

    setCurrentPage(0)
  }, [])

  const handleEndDateChange = useCallback((date: Date | null) => {
    if (!date) return

    setDateRange(prev => ({
      ...prev,
      endDate: new Date(date)
    }))

    setCurrentPage(0)
  }, [])

  const handleNavigateToNew = useCallback(() => {
    router.push(getLocalizedUrl('/orders/new-payment', locale as Locale))
  }, [router, locale])

  // ============================================================
  // Render
  // ============================================================

  return (
    <>
      {loading && <Spinner />}

      <Grid container spacing={4} sx={{ mb: 4 }} alignItems='flex-end'>
        {/* Buscador */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <SearchBar searchParam={searchParam} setSearchParam={setSearchParam} />
        </Grid>

        {/* Fecha inicio */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <AppReactDatepicker
            selectsStart
            id='payment-start-date'
            endDate={dateRange.endDate}
            selected={dateRange.startDate}
            startDate={dateRange.startDate}
            dateFormat='yyyy-MM-dd'
            locale='es'
            customInput={<PickerInput label='Fecha de inicio' />}
            onChange={handleStartDateChange}
          />
        </Grid>

        {/* Fecha fin */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <AppReactDatepicker
            selectsEnd
            id='payment-end-date'
            endDate={dateRange.endDate}
            selected={dateRange.endDate}
            minDate={dateRange.startDate}
            startDate={dateRange.startDate}
            dateFormat='yyyy-MM-dd'
            locale='es'
            customInput={<PickerInput label='Fecha de fin' />}
            onChange={handleEndDateChange}
          />
        </Grid>

        {/* Botón crear */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <Button
            variant='contained'
            color='primary'
            fullWidth
            onClick={handleNavigateToNew}
            endIcon={<i className='tabler-plus' />}
          >
            Crear orden de pago
          </Button>
        </Grid>
      </Grid>

      {/* Estado de error — inline, no crashea la página */}
      {error ? (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            py: 8,
            gap: 2,
            border: '2px dashed',
            borderColor: 'divider',
            borderRadius: 3
          }}
        >
          <i className='tabler-alert-triangle' style={{ fontSize: 48, opacity: 0.4 }} />
          <Typography variant='h6' color='text.secondary'>
            {error}
          </Typography>
          <Button variant='outlined' onClick={fetchData} startIcon={<i className='tabler-refresh' />}>
            Intentar de nuevo
          </Button>
        </Box>
      ) : (
        <>
          <PaymentOrdersTable paymentOrders={paymentOrders} />

          <AppPagination
            pageSize={pageSize}
            totalPages={totalPages}
            changeValuePageSize={handleChangePageSize}
            changeValuePage={handleChangePage}
          />
        </>
      )}
    </>
  )
}
