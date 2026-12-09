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

// Component Imports
import CustomAvatar from '@core/components/mui/Avatar'

// Type Imports
import type { ICompaniesTableProp, ICompaniesList } from '@/interfaces/common/Companies'
import { ScreenWhereIsUSed } from '@/interfaces/common/Companies'

// Styles
import './CompaniesTable.css'

/**
 * Resolve status text to Spanish
 */
const resolveTextStatus = (status: string): string => {
  switch (status) {
    case 'ACTIVE':
      return 'Activo'
    case 'PENDING':
      return 'Pendiente'
    case 'REFUSED':
      return 'Rechazado'
    case 'INACTIVE':
      return 'Inactiva'
    default:
      return status
  }
}

/**
 * Get initials from a string (e.g., "John Doe" -> "JD")
 */
const getInitials = (str: string): string =>
  str.split(/\s/).reduce((response, word) => (response += word.slice(0, 1)), '')

/**
 * CompaniesTable - Displays companies in a table
 * Supports different views based on screenWhereIsUsed prop
 */
export const CompaniesTable = ({
                                 companies,
                                 selectedCompany,
                                 setSelectedCompany,
                                 screenWhereIsUsed
                               }: ICompaniesTableProp) => {
  // Check if companies list is empty
  const isEmpty = useMemo(() => !companies || companies.length === 0, [companies])

  const getAvatar = (avatar: string | null, name: string) => {
    if (avatar) {
      return <CustomAvatar src={avatar} skin='light' size={40} sx={{ borderRadius: '8px' }} />
    } else {
      return (
        <CustomAvatar skin='light' size={40} sx={{ borderRadius: '8px' }}>
          {getInitials(name)}
        </CustomAvatar>
      )
    }
  }

  const handleRowClick = (company: ICompaniesList) => {
    if (setSelectedCompany) {
      setSelectedCompany(company)
    }
  }

  const isRowSelected = (company: ICompaniesList) => {
    return selectedCompany?.companyId === company.companyId
  }

  if (isEmpty) {
    return (
      <Box className='companies-table-empty-state'>
        <i className='tabler-building-off' style={{ fontSize: '3rem', color: 'var(--mui-palette-text-disabled)' }} />
        <Typography variant='h6' color='text.secondary'>
          No hay compañías disponibles
        </Typography>
        <Typography variant='body2' color='text.disabled'>
          {screenWhereIsUsed === ScreenWhereIsUSed.COMPANIES_LIST
            ? 'Comienza agregando tu primera compañía'
            : 'No tienes compañías para seleccionar'}
        </Typography>
      </Box>
    )
  }

  return (
    <TableContainer
      component={Paper}
      className='companies-table-container'
      sx={{
        borderRadius: '12px',
        overflow: 'hidden'
      }}
    >
      <Table>
        <TableHead className='companies-table-header'>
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
              Logo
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
              Nombre comercial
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
              RFC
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
              Razón social
            </TableCell>
            {screenWhereIsUsed === ScreenWhereIsUSed.SHIPMENTS && (
              <TableCell
                sx={{
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  fontSize: '0.875rem',
                  color: 'primary.contrastText',
                  borderBottom: 'none'
                }}
              >
                Código
              </TableCell>
            )}
            {screenWhereIsUsed === ScreenWhereIsUSed.COMPANIES_LIST && (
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
                Estatus
              </TableCell>
            )}
            {/* Columna de selección cuando es seleccionable */}
            {setSelectedCompany && (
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
                Selección
              </TableCell>
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {companies.map(company => {
            const isSelected = isRowSelected(company)

            return (
              <TableRow
                key={company.companyId}
                className={`companies-table-row ${isSelected ? 'selected' : ''}`}
                onClick={() => handleRowClick(company)}
                sx={{
                  cursor: setSelectedCompany ? 'pointer' : 'default',
                  backgroundColor: isSelected ? '#f0fdf4 !important' : 'inherit',
                  borderLeft: isSelected ? '4px solid #22c55e' : '4px solid transparent',
                  '&:hover': {
                    backgroundColor: isSelected ? '#f0fdf4 !important' : 'action.hover'
                  },
                  transition: 'all 0.2s ease'
                }}
              >
                <TableCell className='companies-table-cell'>
                  {getAvatar(company.commerceLogo, company.commerceName)}
                </TableCell>
                <TableCell className='companies-table-cell'>
                  <Typography variant='body2' fontWeight={isSelected ? 600 : 500}>
                    {company.commerceName}
                  </Typography>
                </TableCell>
                <TableCell className='companies-table-cell'>
                  <Typography variant='body2' color='text.secondary'>
                    {company.rfc || 'N/A'}
                  </Typography>
                </TableCell>
                <TableCell className='companies-table-cell'>
                  <Typography variant='body2' color='text.secondary'>
                    {company.legalName || 'N/A'}
                  </Typography>
                </TableCell>
                {screenWhereIsUsed === ScreenWhereIsUSed.SHIPMENTS && (
                  <TableCell className='companies-table-cell'>
                    <Typography variant='body2' fontFamily='monospace' fontWeight={500}>
                      {company.companyCode}
                    </Typography>
                  </TableCell>
                )}
                {screenWhereIsUsed === ScreenWhereIsUSed.COMPANIES_LIST && (
                  <TableCell className='companies-table-cell' sx={{ textAlign: 'center' }}>
                    <Chip
                      label={resolveTextStatus(company.status)}
                      size='small'
                      variant='tonal'
                      color={
                        company.status === 'ACTIVE'
                          ? 'success'
                          : company.status === 'PENDING'
                            ? 'warning'
                            : company.status === 'INACTIVE'
                              ? 'error'
                              : 'error'
                      }
                      sx={{
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        fontSize: '0.75rem'
                      }}
                    />
                  </TableCell>
                )}
                {/* Chip de selección */}
                {setSelectedCompany && (
                  <TableCell className='companies-table-cell' sx={{ textAlign: 'center' }}>
                    {isSelected ? (
                      <Chip
                        label='Seleccionado'
                        size='small'
                        color='success'
                        icon={<i className='tabler-circle-check' style={{ fontSize: 16 }} />}
                        sx={{
                          fontWeight: 600,
                          fontSize: '0.75rem'
                        }}
                      />
                    ) : (
                      <Typography variant='caption' color='text.disabled'>
                        Click para seleccionar
                      </Typography>
                    )}
                  </TableCell>
                )}
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
