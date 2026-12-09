import { useEffect, useRef } from 'react'

import TextField from '@mui/material/TextField'
import IMask, { type FactoryArg, type InputMask } from 'imask'

interface Props {
  maskOptions: FactoryArg
  value: string
  label: string
  placeholder: string
  onChange: (value: string) => void
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void
  size?: 'small' | 'medium'
  error?: boolean
  helperText?: string
  keepOriginal?: boolean
  disabled?: boolean
}

const MaskInput: React.FC<Props> = ({
  maskOptions,
  value,
  label,
  placeholder,
  onChange,
  onBlur,
  size,
  error,
  helperText,
  keepOriginal = true,
  disabled = false
}) => {
  const elementRef = useRef<HTMLInputElement>(null)
  const maskRef = useRef<InputMask<FactoryArg> | null>(null)

  // Crear máscara
  useEffect(() => {
    if (!elementRef.current) return

    maskRef.current = IMask(elementRef.current, maskOptions)

    maskRef.current.on('accept', () => {
      if (!maskRef.current) return

      const newValue = keepOriginal
        ? maskRef.current.unmaskedValue
        : maskRef.current.value

      onChange(newValue)
    })

    return () => {
      maskRef.current?.destroy()
      maskRef.current = null
    }
  }, [maskOptions, keepOriginal, onChange])

  // Sincronizar value externo
  useEffect(() => {
    if (!maskRef.current) return

    if ((value || '') !== maskRef.current.value) {
      maskRef.current.value = value || ''
    }
  }, [value])

  return (
    <TextField
      value={value || ''}
      size={size}
      label={label}
      InputLabelProps={{ shrink: true }}
      onBlur={onBlur}
      placeholder={placeholder}
      inputRef={elementRef}
      error={error}
      helperText={helperText}
      autoComplete='off'
      disabled={disabled}
    />
  )
}

export default MaskInput
