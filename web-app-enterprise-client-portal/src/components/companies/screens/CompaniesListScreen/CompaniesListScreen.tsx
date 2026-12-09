'use client'

import React, { useCallback, useEffect, useState } from 'react'

import { useParams, useRouter } from 'next/navigation'

import { Card, CardContent, CardHeader, Button, Grid, Box, Pagination, Select, MenuItem, Typography } from '@mui/material'
import { sileo } from 'sileo'

import type { Locale } from '@/configs/i18n'
import type { ICompaniesList, IClientCompanyModal } from '@/interfaces/common/Companies'
import { ClientCompanyStatusEnum, DefaultClientCompanyModal, ModalTypeEnum } from '@/interfaces/common/Companies'

import { getCompanies, getPermissionToCreateShipments } from '@/services/companies/companies.service'

import { getLocalizedUrl } from '@/utils/i18n'
import { useDebounce } from '@/hooks/useDebounce'

import { CompaniesTable } from '../../ui/CompaniesTable'
import { ClientCompaniesModal } from '../../ui/ClientCompaniesModal'
import Spinner from '@/components/spinner/Spinner'
import SearchBar from '@/components/search-bar/SearchBar'


/**
 * CompaniesListScreen - Main screen for displaying affiliated companies
 * Features:
 * - Permission checking (requires tax data)
 * - Company list display with table
 * - Search/filter functionality (Backend integrated)
 * - Add new company affiliation
 */
export const CompaniesListScreen = () => {
  const router = useRouter()
  const { lang: locale } = useParams()

  const [companies, setCompanies] = useState<ICompaniesList[]>([])
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [modalOptions, setModalOptions] = useState<IClientCompanyModal>(DefaultClientCompanyModal)
  const [loading, setLoading] = useState(false)
  const [viewPage, setViewPage] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Pagination states
  const [page, setPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(10)
  const [totalPages, setTotalPages] = useState<number>(0)
  const [totalElements, setTotalElements] = useState<number>(0)

  // Debounce search term
  const debouncedSearchTerm = useDebounce(searchTerm, 500)

  /**
   * Check if user has permission to view this page (tax data required)
   */
  const fetchPermission = useCallback(async () => {
    try {
      const response = await getPermissionToCreateShipments() as any


      if (!response.alreadyUploadCustomerData) {
        sileo.error({ title: 'Error', description: 'Es necesario ingresar tu información fiscal para poder afiliarte a una compañía' })
        router.push(getLocalizedUrl('/profile', locale as Locale))
      } else {
        setViewPage(true)
      }
    } catch (err) {
      console.error('Error checking permissions:', err)
      sileo.error({ title: 'Error', description: 'Error al verificar permisos' })
      setError('Error al verificar permisos. Por favor, intenta nuevamente.')
    }
  }, [router, locale])

  /**
   * Fetch affiliated companies
   */
  const fetchCompanies = useCallback(async () => {
    setLoading(true)

    try {
      // Backend returns plain array instead of paginated response
      // So we need to handle pagination and filtering on client side
      const response = await getCompanies('', 0, 1000) // Get all companies

      console.log('response ----->', response);


      // Response is a plain array, not paginated
      let companiesData: any[] = Array.isArray(response) ? response : (response?.content || [])

      // Apply client-side filtering
      if (debouncedSearchTerm) {
        const searchLower = debouncedSearchTerm.toLowerCase()

        companiesData = companiesData.filter((company: any) =>
          company.commerceName?.toLowerCase().includes(searchLower) ||
          company.legalName?.toLowerCase().includes(searchLower) ||
          company.rfc?.toLowerCase().includes(searchLower) ||
          company.companyCode?.toLowerCase().includes(searchLower)
        )
      }

      // Calculate pagination
      const totalElems = companiesData.length
      const totalPgs = Math.ceil(totalElems / pageSize)

      // Apply client-side pagination
      const startIndex = (page - 1) * pageSize
      const endIndex = startIndex + pageSize
      const paginatedData = companiesData.slice(startIndex, endIndex)

      setCompanies(paginatedData)
      setTotalPages(totalPgs)
      setTotalElements(totalElems)
    } catch (err) {
      console.error('Error fetching companies:', err)
      sileo.error({ title: 'Error', description: 'Se ha presentado un error al cargar las compañías' })
      setCompanies([])
      setTotalPages(0)
      setTotalElements(0)
      setError('Error al cargar las compañías. Por favor, intenta nuevamente.')
    } finally {
      setLoading(false)
    }
  }, [debouncedSearchTerm, page, pageSize])

  /**
   * Open modal to add new company affiliation
   */
  const handleOpenModalToForm = useCallback(() => {
    setModalOptions({
      viewModal: true,
      type: ModalTypeEnum.FORM,
      status: ClientCompanyStatusEnum.ACTIVE
    })
  }, [])

  /**
   * Refresh companies list
   */
  const handleRefresh = useCallback(() => {
    fetchCompanies()
  }, [fetchCompanies])

  // Check permissions on mount
  useEffect(() => {
    fetchPermission()
  }, [fetchPermission])

  // Fetch companies when permission granted or params change
  useEffect(() => {
    if (viewPage) {
      fetchCompanies()
    }
  }, [viewPage, fetchCompanies])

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
    setPage(1)
  }

  if (!viewPage) {
    return null
  }

  // Estados de error
  if (error) {
    throw error;
  }


  return (
    <>
      {loading && <Spinner />}

      <Card>
        <CardHeader title='Listado de compañías afiliadas' className='pbe-0' />
        <CardContent>
          <Grid container spacing={3}>
            {/* Search bar and Add button row */}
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
                    placeholder='Buscar por nombre o RFC...'
                  />
                </Box>
                <Button
                  variant='contained'
                  onClick={handleOpenModalToForm}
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
                  Agregar compañía
                </Button>
              </Box>
            </Grid>

            {/* Companies table */}
            <Grid size={{ xs: 12 }}>
              <CompaniesTable
                companies={companies}
                screenWhereIsUsed={'COMPANIES_LIST' as any}
                setmodalOptions={setModalOptions}
              />
            </Grid>

            {/* Pagination */}
            {!loading && companies.length > 0 && totalPages > 0 && (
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
                      {`Mostrando ${companies.length} de ${totalElements} compañías`}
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

      <ClientCompaniesModal
        modalOptions={modalOptions}
        setmodalOptions={setModalOptions}
        setrefresh={handleRefresh}
      />
    </>
  )
}
