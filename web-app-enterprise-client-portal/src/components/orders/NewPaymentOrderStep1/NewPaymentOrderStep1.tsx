'use client'

import { useCallback, useEffect, useState } from 'react'

import { Box, Button, Stack, Typography } from '@mui/material'
import { sileo } from 'sileo'

import { CompaniesTable } from '@/components/companies/ui/CompaniesTable/CompaniesTable'
import SearchBar from '@/components/search-bar/SearchBar'
import Spinner from '@/components/spinner/Spinner'
import DirectionalIcon from '@/components/DirectionalIcon'

import { useDebounce } from '@/hooks/useDebounce'
import { getCompaniesActive } from '@/services/companies/companies.service'
import { ScreenWhereIsUSed } from '@/interfaces/common/Companies'
import type { ICompaniesList } from '@/interfaces/common/Companies'
import type { NewPaymentOrderStep1Props } from '@/interfaces/orders/OrderForms'

export const NewPaymentOrderStep1 = ({
                                       handleNext,
                                       handleBack,
                                       setCompany,
                                       company
                                     }: NewPaymentOrderStep1Props) => {
  const [companies, setCompanies] = useState<ICompaniesList[]>([])
  const [searchParam, setSearchParam] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const debouncedSearch = useDebounce(searchParam, 1000)

  // ============================================================
  // Fetch de datos
  // ============================================================

  const fetchCompaniesActive = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await getCompaniesActive()

      setCompanies(response)
    } catch (err) {
      setError(err as Error)
    } finally {
      setLoading(false)
    }
  }, [])

  // ============================================================
  // Filtro local
  // ============================================================

  const filterCompanies = useCallback(
    (term: string): ICompaniesList[] => {
      const lowerTerm = term.toLowerCase()

      return companies.filter(
        item =>
          item.commerceName.toLowerCase().includes(lowerTerm) ||
          item.companyCode.toLowerCase().includes(lowerTerm)
      )
    },
    [companies]
  )

  useEffect(() => {
    if (searchParam.length > 0) {
      setCompanies(filterCompanies(searchParam))
    } else {
      fetchCompaniesActive()
    }
  }, [debouncedSearch])

  // ============================================================
  // Handlers
  // ============================================================

  const handleValidateCompany = useCallback(() => {
    if (!company) {
      sileo.error({ title: 'Error', description: 'No se ha seleccionado una compañía' })

      return
    }

    handleNext()
  }, [company, handleNext])

  if (error) throw error

  // ============================================================
  // Render
  // ============================================================

  return (
    <Box sx={{ position: 'relative', width: '100%' }}>
      {loading && <Spinner />}

      <Stack spacing={4}>
        {/* Búsqueda */}
        <Box>
          <Typography variant='subtitle2' sx={{ mb: 1, color: 'text.secondary' }}>
            Busca la empresa por nombre o código:
          </Typography>
          <SearchBar searchParam={searchParam} setSearchParam={setSearchParam} />
        </Box>

        {/* Tabla */}
        <Box sx={{ minHeight: '50vh', width: '100%' }}>
          <CompaniesTable
            companies={companies}
            selectedCompany={company}
            setSelectedCompany={setCompany}
            screenWhereIsUsed={ScreenWhereIsUSed.SHIPMENTS}
          />
        </Box>

        {/* Botones */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Button
            variant='tonal'
            color='secondary'
            onClick={handleBack}
            startIcon={<DirectionalIcon ltrIconClass='tabler-arrow-left' rtlIconClass='tabler-arrow-right' />}
          >
            Cancelar
          </Button>
          <Button
            variant='contained'
            onClick={handleValidateCompany}
            disabled={!company}
            endIcon={<DirectionalIcon ltrIconClass='tabler-arrow-right' rtlIconClass='tabler-arrow-left' />}
          >
            Siguiente
          </Button>
        </Box>
      </Stack>
    </Box>
  )
}
