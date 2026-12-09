import React from 'react'

import { TextField, InputAdornment, IconButton } from '@mui/material'

export interface ISearchBar {
  searchParam: string
  setSearchParam: (value: string) => void
  placeholder?: string
}

/**
 * SearchBar - Modern search input component
 * Features minimalist design with search icon and clear button
 */
const SearchBar = ({ searchParam, setSearchParam, placeholder = 'Buscar compañía...' }: ISearchBar) => {
  return (
    <TextField
      size='small'
      value={searchParam}
      placeholder={placeholder}
      onChange={(e) => setSearchParam(e.target.value)}
      sx={{
        '& .MuiOutlinedInput-root': {
          height: '40px',
          borderRadius: '8px',
          backgroundColor: 'background.paper',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            boxShadow: 'var(--mui-customShadows-xs)'
          },
          '&.Mui-focused': {
            boxShadow: 'var(--mui-customShadows-sm)'
          }
        }
      }}
      InputProps={{
        startAdornment: (
          <InputAdornment position='start'>
            <i className='tabler-search' style={{ fontSize: '1.25rem', color: 'var(--mui-palette-text-secondary)' }} />
          </InputAdornment>
        ),
        endAdornment: searchParam && (
          <InputAdornment position='end'>
            <IconButton
              size='small'
              edge='end'
              onClick={() => setSearchParam('')}
              sx={{
                transition: 'all 0.2s',
                '&:hover': {
                  backgroundColor: 'action.hover'
                }
              }}
            >
              <i className='tabler-x' style={{ fontSize: '1.125rem' }} />
            </IconButton>
          </InputAdornment>
        )
      }}
    />
  )
}

export default SearchBar
