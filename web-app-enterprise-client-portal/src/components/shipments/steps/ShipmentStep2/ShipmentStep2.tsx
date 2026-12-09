'use client'

import { useCallback, useEffect, useState } from 'react'

import { Box, Grid } from '@mui/material'
import Button from '@mui/material/Button'
import { sileo } from 'sileo'

import { TypeFlowEnum, type IShipmentStep2Props } from '@/interfaces/shipment/ShipmentStep'
import type { ICompaniesList } from '@/interfaces/common/Companies'
import { ScreenWhereIsUSed } from '@/interfaces/common/Companies'
import DirectionalIcon from '@/components/DirectionalIcon'
import { getCompaniesActive } from '@/services/companies/companies.service'

import SearchBar from '@/components/search-bar/SearchBar'
import { useDebounce } from '@/hooks/useDebounce'
import Spinner from '@/components/spinner/Spinner'
import {CompaniesTable} from "@components/companies";

export const ShipmentStep2 = ({ handleNext, handlePrev, shipment, setShipment, typeFlow }: IShipmentStep2Props) => {
  const [companies, setCompanies] = useState<ICompaniesList[]>([])
  const [selectedCompany, setSelectedCompany] = useState<ICompaniesList | null>(null)
  const [searchParam, setSearchParam] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const debouncedSearch = useDebounce(searchParam, 1000)

  // ============================================================
  // Fetch
  // ============================================================

  const fetchCompaniesActive = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await getCompaniesActive()

      setCompanies(response)

      // Pre-seleccionar compañía si ya estaba en el shipment
      if (shipment.companyId) {
        const found = response.find((c: ICompaniesList) => c.companyId === shipment.companyId)

        if (found) setSelectedCompany(found)
      }
    } catch (err) {
      setError(err as Error)
    } finally {
      setLoading(false)
    }
  }, [shipment.companyId])

  // ============================================================
  // Filtro local
  // ============================================================

  const filterCompanies = useCallback(
    (term: string): ICompaniesList[] => {
      const lower = term.toLowerCase()

      return companies.filter(
        c =>
          c.commerceName.toLowerCase().includes(lower) ||
          c.companyCode.toLowerCase().includes(lower)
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
    if (!selectedCompany && typeFlow !== TypeFlowEnum.EDIT) {
      sileo.error({ title: 'Error', description: 'No se ha seleccionado una compañía' })

      return
    }

    setShipment({
      ...shipment,
      companyId: selectedCompany ? selectedCompany.companyId : shipment.companyId
    })

    handleNext()
  }, [selectedCompany, typeFlow, shipment, setShipment, handleNext])

  const handleCompanySelection = useCallback(() => {
      sileo.warning({ title: 'Advertencia', description: 'No es posible modificar esta sección' })
  }, [])

  // Error boundary
  if (error) throw error

  // ============================================================
  // Render
  // ============================================================

  return (
    <div className='mbe-5'>
      {loading && <Spinner />}

      <Grid container spacing={6}>
        <Grid size={12}>
          <Box>
            <SearchBar searchParam={searchParam} setSearchParam={setSearchParam} />
          </Box>
        </Grid>

        <Grid size={12} sx={{ minHeight: '50vh' }}>
          <CompaniesTable
            companies={companies}
            selectedCompany={selectedCompany}
            setSelectedCompany={typeFlow === TypeFlowEnum.EDIT ? handleCompanySelection : setSelectedCompany}
            screenWhereIsUsed={ScreenWhereIsUSed.SHIPMENTS}
          />
        </Grid>

        <Grid size={12} className='flex justify-between'>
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
            onClick={handleValidateCompany}
            endIcon={<DirectionalIcon ltrIconClass='tabler-arrow-right' rtlIconClass='tabler-arrow-left' />}
          >
            Siguiente
          </Button>
        </Grid>
      </Grid>
    </div>
  )
}

// export default ShipmentStep2
