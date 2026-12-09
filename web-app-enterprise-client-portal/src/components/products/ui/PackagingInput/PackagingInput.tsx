'use client'

import { useState, useEffect } from 'react'

// MUI Imports
import Autocomplete from '@mui/material/Autocomplete'
import TextField from '@mui/material/TextField'

// Interface Imports
import { PackagingCatalog } from '@/interfaces/sat/SAT'

interface IPackagingInputProps {
  value: string
  onChange: (value: string) => void
  label: string
  error?: boolean
  helperText?: string
  disabled?: boolean
}

export const PackagingInput = ({
  value,
  onChange,
  label,
  error = false,
  helperText,
  disabled = false
}: IPackagingInputProps) => {
  const [inputValue, setInputValue] = useState<string>('')

  // Ensure value is always a string (handle null/undefined)
  const valueStr = value ?? ''
  
  
  // Find selected option
  const selectedOption = PackagingCatalog.find(opt => opt.claveSAT === valueStr) || null

  // Sync inputValue with external value changes
  useEffect(() => {
    if (valueStr && selectedOption) {
      const displayValue = `${selectedOption.claveSAT} - ${selectedOption.descripcion}`

      if (inputValue !== displayValue) {
        setInputValue(displayValue)
      }
    } else if (!valueStr) {
      setInputValue('')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [valueStr, selectedOption?.claveSAT])

  return (
    <Autocomplete
      value={selectedOption}
      onChange={(_, newValue) => {
        onChange(newValue?.claveSAT || '')
      }}
      inputValue={inputValue}
      onInputChange={(_, newInputValue, reason) => {
        // Only update inputValue when user is typing
        if (reason === 'input') {
          setInputValue(newInputValue)
        } else if (reason === 'reset' && selectedOption) {
          // Keep selected value on reset
          setInputValue(`${selectedOption.claveSAT} - ${selectedOption.descripcion}`)
        } else if (reason === 'clear') {
          setInputValue('')
        }
      }}
      options={PackagingCatalog}
      getOptionLabel={option => {
        if (typeof option === 'string') return option
        const clave = option.claveSAT || ''
        const descripcion = option.descripcion || ''

        return clave ? `${clave} - ${descripcion}` : descripcion
      }}
      disabled={disabled}
      isOptionEqualToValue={(option, value) => option.claveSAT === value.claveSAT}
      noOptionsText='No se encontraron resultados'
      renderInput={params => (
        <TextField
          {...params}
          label={label}
          error={error}
          helperText={helperText}
        />
      )}
      sx={{
        '& .MuiAutocomplete-input': {
          fontSize: '0.875rem'
        }
      }}
    />
  )
}
