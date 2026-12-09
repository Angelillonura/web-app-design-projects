'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'

import { Autocomplete, CircularProgress, Stack, TextField } from '@mui/material'
import { sileo } from 'sileo'

import { useDebounce } from '@/hooks/useDebounce'
import { getPlaces4Shipment } from '@/services/shipment/shipment.service'

import type { IInputSearchPlaceProps, IPlacesResponse } from '../InterfacesInputSearchPlace'

// ============================================================
// Constantes
// ============================================================

const MIN_SEARCH_LENGTH = 3
const DEBOUNCE_MS = 500

// ============================================================
// Componente
// ============================================================

export const InputSearchPlace = ({ label, address, setAddress, submit }: IInputSearchPlaceProps) => {
  const [inputValue, setInputValue] = useState('')
  const [options, setOptions] = useState<IPlacesResponse[]>([])
  const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState<IPlacesResponse | null>(null)

  const debouncedSearch = useDebounce(inputValue, DEBOUNCE_MS)

  // ============================================================
  // Pre-llenar si ya hay dirección guardada
  // ============================================================

  useEffect(() => {
    if (address !== null) {
      setInputValue(address.formatted_address)
      setSelected(address)

      setOptions(prev => {
        const exists = prev.some(o => o.formatted_address === address.formatted_address)

        return exists ? prev : [address, ...prev]
      })
    }
  }, [address])

  // ============================================================
  // Búsqueda automática con debounce
  // ============================================================

  useEffect(() => {
    // No buscar si ya hay una dirección seleccionada
    if (selected && inputValue === selected.formatted_address) return

    if (debouncedSearch.trim().length < MIN_SEARCH_LENGTH) {
      setOptions([])

      return
    }

    fetchPlaces(debouncedSearch)
  }, [debouncedSearch])

  const fetchPlaces = useCallback(async (search: string) => {
    setLoading(true)

    try {
      const response = await getPlaces4Shipment(search)

      if (Array.isArray(response) && response.length > 0) {
        setOptions(response)
      } else {
        setOptions([])
      }
    } catch {
      sileo.error({ title: 'Error', description: 'Error al buscar lugares, por favor intenta nuevamente' })
      setOptions([])
    } finally {
      setLoading(false)
    }
  }, [])

  // ============================================================
  // Handlers
  // ============================================================

  const handleSelect = useCallback(
    (_event: React.SyntheticEvent, value: IPlacesResponse | null) => {
      setSelected(value)

      if (value) {
        setAddress(value)
      }

      if (!value) {
        setOptions([])
      }
    },
    [setAddress]
  )

  const handleInputChange = useCallback(
    (_event: React.SyntheticEvent, value: string, reason: string) => {
      setInputValue(value)

      if (reason === 'clear' || value === '') {
        setSelected(null)
        setOptions([])
      }
    },
    []
  )

  // ============================================================
  // Memoized props
  // ============================================================

  const noOptionsText = useMemo(() => {
    if (loading) return 'Buscando...'
    if (inputValue.length > 0 && inputValue.length < MIN_SEARCH_LENGTH) return 'Escribe al menos 3 caracteres'
    if (inputValue.length >= MIN_SEARCH_LENGTH && options.length === 0) return 'No se encontraron resultados'

    return 'Escribe para buscar una dirección'
  }, [loading, inputValue, options.length])

  // ============================================================
  // Render
  // ============================================================

  return (
    <>
      <Stack direction='row' spacing={2} alignItems='flex-start'>
        <Autocomplete
          fullWidth
          value={selected}
          options={options}
          loading={loading}
          inputValue={inputValue}
          noOptionsText={noOptionsText}
          getOptionLabel={(option) => option.formatted_address}
          isOptionEqualToValue={(option, val) =>
            option.formatted_address === val.formatted_address
          }
          filterOptions={(x) => x}
          onChange={handleSelect}
          onInputChange={handleInputChange}
          renderInput={(params) => (
            <TextField
              {...params}
              label={label}
              size='small'
              placeholder='Escribe una dirección o lugar...'
              error={submit && !selected}
              helperText={submit && !selected ? `El campo ${label} es requerido` : ''}
              slotProps={{
                input: {
                  ...params.InputProps,
                  endAdornment: (
                    <>
                      {loading && <CircularProgress color='inherit' size={20} />}
                      {params.InputProps.endAdornment}
                    </>
                  )
                }
              }}
            />
          )}
          renderOption={(props, option, { index }) => (
            <li {...props} key={`${option.location.lat}-${option.location.lng}-${index}`}>
              <i className='tabler-map-pin' style={{ marginRight: 8, color: '#7367F0', flexShrink: 0 }} />
              {option.formatted_address}
            </li>
          )}
        />
      </Stack>

      {submit && !selected && (
        <span style={{ color: 'red' }}>{`El campo ${label} es requerido`}</span>
      )}
    </>
  )
}
