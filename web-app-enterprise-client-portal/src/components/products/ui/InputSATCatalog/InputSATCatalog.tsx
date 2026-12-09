'use client'

import { useState, useEffect, useCallback } from 'react'

// MUI Imports
import Autocomplete from '@mui/material/Autocomplete'
import TextField from '@mui/material/TextField'
import CircularProgress from '@mui/material/CircularProgress'

// Interface Imports
import { InputSatCatalogEnum, type IKeyUnitAndKeyProduct } from '@/interfaces/sat/SAT'

// Service Imports
import { getCatalogKeyUnit, getCatalogKeyProduct, getCatalogDangerMaterial } from '@/services/sat'

// Hook for debouncing
import { useDebounce } from '@/hooks/useDebounce'

interface IInputSATCatalogProps {
  catalogType: 'unit' | 'product' | 'danger'
  value: string
  onChange: (value: string) => void
  onSelectionChange?: (item: IKeyUnitAndKeyProduct | null) => void // New callback for full object
  label: string
  error?: boolean
  helperText?: string
  required?: boolean
  disabled?: boolean
}

export const InputSATCatalog = ({
  catalogType,
  value,
  onChange,
  onSelectionChange,
  label,
  error = false,
  helperText,
  required = false,
  disabled = false
}: IInputSATCatalogProps) => {
  const [options, setOptions] = useState<IKeyUnitAndKeyProduct[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [inputValue, setInputValue] = useState<string>('')
  const [open, setOpen] = useState<boolean>(false)

  const debouncedSearchTerm = useDebounce(inputValue, 500)

  // Fetch catalog data based on type and search term
  const fetchCatalogData = useCallback(
    async (searchTerm: string = '') => {
      setLoading(true)

      // Map catalog type to enum
      const getInputEnum = (): InputSatCatalogEnum => {
        switch (catalogType) {
          case 'unit':
            return InputSatCatalogEnum.UNIT
          case 'product':
            return InputSatCatalogEnum.PRODUCT
          case 'danger':
            return InputSatCatalogEnum.DANGER_MATERIAL
          default:
            return InputSatCatalogEnum.UNIT
        }
      }

      try {
        let response: any
        const inputEnum = getInputEnum()

        // Fetch based on catalog type
        if (inputEnum === InputSatCatalogEnum.UNIT) {
          response = await getCatalogKeyUnit(searchTerm)
        } else if (inputEnum === InputSatCatalogEnum.PRODUCT) {
          response = await getCatalogKeyProduct(searchTerm)
        } else if (inputEnum === InputSatCatalogEnum.DANGER_MATERIAL) {
          response = await getCatalogDangerMaterial(searchTerm)
        }

        const items = response?.content || response || []

        // Map response to normalize field names
        let normalizedItems: IKeyUnitAndKeyProduct[] = []

        if (inputEnum === InputSatCatalogEnum.PRODUCT) {
          // Product catalog uses: claveProdServiceId, description, dangerMaterial
          normalizedItems = items.map((item: any) => ({
            clave: item.claveProdServiceId || item.key || '',
            descripcion: item.description || item.descripcion || '',
            dangerMaterial: item.dangerMaterial // Preserve dangerMaterial field (string: "1", "0,1" or "0")
          }))
        } else if (inputEnum === InputSatCatalogEnum.DANGER_MATERIAL) {
          // Danger material catalog uses: claveMaterialPeligroso, descripcion
          normalizedItems = items.map((item: any) => ({
            clave: item.claveMaterialPeligroso || item.key || '',
            descripcion: item.descripcion || item.description || ''
          }))
        } else {
          // Unit catalog already uses: clave, descripcion
          normalizedItems = items.map((item: any) => ({
            clave: item.clave || item.key || '',
            descripcion: item.descripcion || item.description || ''
          }))
        }

        // Filter out items with empty keys and add uniqueId
        const validItems = normalizedItems
          .filter((item: IKeyUnitAndKeyProduct) => item.clave && item.clave.trim() !== '')
          .map((item: IKeyUnitAndKeyProduct, index: number) => ({
            ...item,
            uniqueId: `${item.clave}-${index}`
          }))

        setOptions(validItems as IKeyUnitAndKeyProduct[])
      } catch (error) {
        console.error(`Error fetching ${catalogType} catalog:`, error)
        setOptions([])
      } finally {
        setLoading(false)
      }
    },
    [catalogType]
  )

  // Fetch all options when dropdown opens
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (open && options.length === 0) {
      fetchCatalogData('')
    }
  }, [open, fetchCatalogData, options.length])

  // Fetch initial data if there's a value but no options (for edit mode)
  useEffect(() => {
    if (value && options.length === 0 && !open) {
      fetchCatalogData(value)
    }
  }, [value, options.length, open, fetchCatalogData])

  // Fetch filtered options when user types
  useEffect(() => {
    if (debouncedSearchTerm && open) {
      fetchCatalogData(debouncedSearchTerm)
    }
  }, [debouncedSearchTerm, open, fetchCatalogData])

  // Find selected option
  const selectedOption = options.find(opt => opt.clave === value) || null

  // Sync inputValue with external value changes
  useEffect(() => {
    if (value && selectedOption) {
      const displayValue = `${selectedOption.clave} - ${selectedOption.descripcion}`

      if (inputValue !== displayValue) {
        setInputValue(displayValue)
      }
    } else if (!value) {
      setInputValue('')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, selectedOption?.clave])

  return (
    <Autocomplete
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      value={selectedOption}
      onChange={(_, newValue) => {
        onChange(newValue?.clave || '')

        // Call the selection change callback with full object
        if (onSelectionChange) {
          onSelectionChange(newValue)
        }
      }}
      inputValue={inputValue}
      onInputChange={(_, newInputValue, reason) => {
        // Only update inputValue when user is typing
        if (reason === 'input') {
          setInputValue(newInputValue)
        } else if (reason === 'reset' && selectedOption) {
          // Keep selected value on reset
          setInputValue(`${selectedOption.clave} - ${selectedOption.descripcion}`)
        } else if (reason === 'clear') {
          setInputValue('')
        }
      }}
      options={options}
      getOptionLabel={option => {
        if (typeof option === 'string') return option
        const clave = option.clave || ''
        const descripcion = option.descripcion || ''

        return clave ? `${clave} - ${descripcion}` : descripcion
      }}
      getOptionKey={option => {
        if (typeof option === 'string') return option
        const uniqueId = (option as any).uniqueId

        return uniqueId || option.clave
      }}
      loading={loading}
      disabled={disabled}
      isOptionEqualToValue={(option, value) => option.clave === value.clave}
      noOptionsText={loading ? 'Cargando...' : 'No se encontraron resultados'}
      renderInput={params => (
        <TextField
          {...params}
          label={label}
          error={error}
          helperText={helperText}
          required={required}
          InputProps={{
            ...params.InputProps,
            endAdornment: (
              <>
                {loading ? <CircularProgress color='inherit' size={20} /> : null}
                {params.InputProps.endAdornment}
              </>
            )
          }}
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
