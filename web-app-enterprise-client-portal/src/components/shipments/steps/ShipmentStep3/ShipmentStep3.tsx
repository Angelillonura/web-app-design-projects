'use client'

import { useState, useEffect, useCallback } from 'react'

import { useParams, useRouter } from 'next/navigation'

import axios from 'axios'
import { Controller, useForm } from 'react-hook-form'
import { Box, Divider, Grid, Typography } from '@mui/material'
import Switch from '@mui/material/Switch'
import Button from '@mui/material/Button'
import { LoadingButton } from '@mui/lab'
import FormControlLabel from '@mui/material/FormControlLabel'
import { sileo } from 'sileo'

import type { Locale } from '@configs/i18n'
import CustomTextField from '@core/components/mui/TextField'
import DirectionalIcon from '@/components/DirectionalIcon'
import Spinner from '@/components/spinner/Spinner'
import { InputSearchPlace } from '@/components/shipments/search-place'
import { ShipmentStep3Map } from '../ShipmentStep3Map'

import { getLocalizedUrl } from '@/utils/i18n'
import { createShipment, updateShipment, saveFilesToShipment } from '@/services/shipment/shipment.service'
import { MAPBOX_ACCESS_TOKEN } from '@/config/mapbox'
import { findStateIdByName, normalizeStateName } from '@/components/shipments/stateMetadata'

import type { IPlacesResponse } from '@/components/shipments/search-place/InterfacesInputSearchPlace'
import type { AddressShipment, IShipment } from '@/interfaces/shipment/Shipment'
import { DefaultShipment, ShipmentStatus, TypeAssignmentEnum } from '@/interfaces/shipment/Shipment'
import { TypeFlowEnum, type IShipmentStep3Props } from '@/interfaces/shipment/ShipmentStep'

// ============================================================
// Constantes
// ============================================================

const RFC_REGEX = /^[A-ZÑ&]{3,4}\d{6}[A-Z\d]{2}[A\d]$/i
const GENERIC_RFC = 'XAXX010101000'

/** Distancia máxima razonable en km para una ruta terrestre en México */
const MAX_ROUTE_DISTANCE_KM = 5000

const LEGEND_ICON_SX = {
  width: 28,
  height: 28,
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: '2px solid white',
  boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
} as const

// ============================================================
// Types
// ============================================================

interface FormValues {
  requireManeuver: boolean
  maneuverDescription: string
  useGenericRFC: boolean
  rfc: string
}

// ============================================================
// Componente principal
// ============================================================

export const ShipmentStep3 = ({ handlePrev, shipment, setShipment, typeFlow }: IShipmentStep3Props) => {
  const router = useRouter()
  const { lang: locale } = useParams()

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm<FormValues>({
    defaultValues: {
      requireManeuver: false,
      maneuverDescription: '',
      useGenericRFC: true,
      rfc: ''
    },
    mode: 'onBlur'
  })

  // Estado
  const [loading, setLoading] = useState(false)
  const [origin, setOrigin] = useState<IPlacesResponse | null>(null)
  const [destination, setDestination] = useState<IPlacesResponse | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [maneuverEnabled, setManeuverEnabled] = useState(false)
  const [useGenericRFC, setUseGenericRFC] = useState(true)

  // Ruta del mapa
  const [route, setRoute] = useState<GeoJSON.Geometry | null>(null)
  const [routeError, setRouteError] = useState<string | null>(null)
  const [duration, setDuration] = useState(0)
  const [distance, setDistance] = useState(0)

  // ============================================================
  // Inicialización desde shipment existente
  // ============================================================

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!shipment.address || shipment.address.length === 0) return

      const originAddr = shipment.address.find(a => a.addresType === 'ORIGEN')

      if (originAddr) {
        setOrigin({
          shipmentAddressId: originAddr.shipmentAddressId,
          location: { lat: Number(originAddr.latitude), lng: Number(originAddr.longitude) },
          state: originAddr.state,
          formatted_address: originAddr.address,
          postal_code: originAddr.postalCode
        })
      }

      const destAddr = shipment.address.find(a => a.addresType === 'DESTINO')

      if (destAddr) {
        setDestination({
          shipmentAddressId: destAddr.shipmentAddressId,
          location: { lat: Number(destAddr.latitude), lng: Number(destAddr.longitude) },
          state: destAddr.state,
          formatted_address: destAddr.address,
          postal_code: destAddr.postalCode
        })
      }
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  // ============================================================
  // Fetch ruta de Mapbox
  // ============================================================

  useEffect(() => {
    if (!origin || !destination) {
      setRoute(null)
      setRouteError(null)
      setDistance(0)
      setDuration(0)

      return
    }

    const fetchRoute = async () => {
      setRouteError(null)

      try {
        const url = `https://api.mapbox.com/directions/v5/mapbox/driving/${origin.location.lng},${origin.location.lat};${destination.location.lng},${destination.location.lat}?geometries=geojson&access_token=${MAPBOX_ACCESS_TOKEN}`
        const response = await axios.get(url)
        const data = response.data

        // Mapbox devuelve code: "NoRoute" cuando no hay camino terrestre
        if (data.code === 'NoRoute' || !data.routes || data.routes.length === 0) {
          setRoute(null)
          setDistance(0)
          setDuration(0)
          setRouteError('No se encontró una ruta terrestre entre origen y destino. Verifica que ambas direcciones sean accesibles por carretera.')

          return
        }

        const routeData = data.routes[0]
        const distanceKm = routeData.distance / 1000

        setRoute(routeData.geometry)
        setDuration(routeData.duration)
        setDistance(routeData.distance)

        // Validar distancia excesiva (posible ruta inviable)
        if (distanceKm > MAX_ROUTE_DISTANCE_KM) {
          setRouteError(`La ruta calculada es de ${distanceKm.toFixed(0)} km. Verifica que el origen y destino sean correctos.`)
        }
      } catch (error) {
        console.error('Error al obtener la ruta:', error)
        setRoute(null)
        setDistance(0)
        setDuration(0)
        setRouteError('Error al calcular la ruta. Verifica las direcciones e intenta nuevamente.')
      }
    }

    fetchRoute()
  }, [origin, destination])

  // ============================================================
  // Helpers para construir DTOs
  // ============================================================

  const buildMaterials = useCallback(() => {
    // @ts-ignore
    return shipment.materials.map((item: Record<string, unknown>) => ({
      shipmentMarerialType: 'PALETS',
      material: item.material,
      piece: item.piece,
      high: item.high,
      heigth: item.height ?? item.heigth,
      width: item.width,
      weight: item.weight,
      mark: 'TOTAL',
      description: item.description,
      isTotalWeight: true,
      shipmentMaterialId: item.id || item.shipmentMaterialId || `shm_${crypto.randomUUID().replace(/-/g, '')}`,      customerProductId: item.customerProductId ?? ''
    }))
  }, [shipment.materials])

  const buildAddresses = useCallback(() => {
    if (!origin || !destination) return []

    return [
      {
        shipmentAddressId: shipment.origin?.shipmentAddressId ?? '',
        address: origin.formatted_address,
        town: '',
        state: normalizeStateName(origin.state),
        latitude: origin.location.lat,
        longitude: origin.location.lng,
        addresType: 'ORIGEN',
        indications: '',
        postalCode: origin.postal_code,
        demarcation: findStateIdByName(origin.state),
        externalNumber: '',
        internalNumber: ''
      },
      {
        shipmentAddressId: shipment.destination?.shipmentAddressId ?? '',
        address: destination.formatted_address,
        town: '',
        state: normalizeStateName(destination.state),
        latitude: destination.location.lat,
        longitude: destination.location.lng,
        addresType: 'DESTINO',
        indications: '',
        postalCode: destination.postal_code,
        demarcation: findStateIdByName(destination.state),
        externalNumber: '',
        internalNumber: ''
      }
    ]
  }, [origin, destination, shipment.origin, shipment.destination])

  /** DTO compartido entre create y update */
  const buildShipmentDTO = useCallback(
    (formValues: FormValues) => ({
      shipmentId: shipment.shipmentId,
      shipmentDateStart: new Date(shipment.startDate).getTime(),
      shipmentDateEnd: new Date(shipment.endDate).getTime(),
      additionalPermitions: true,
      permitionsDescription: shipment.permitionsDescription,
      memberId: '',
      suggestedCost: '',
      gain: '',
      truckId: '',
      container: [],
      shipmentType: TypeAssignmentEnum.DIRIGIDA,
      shipmentEstatus: ShipmentStatus.ASIGNADA,
      material: buildMaterials(),
      address: buildAddresses(),
      materialDelete: [],
      containerDelete: null,
      distance: Math.round(distance / 1000),
      duration,
      typeContainer: '',
      companyInterbusiness: '',
      companyId: shipment.companyId,
      memberOwner: '',
      requireManeuver: formValues.requireManeuver,
      maneuverDescription: formValues.maneuverDescription,
      deliveryRequirements: 'INK',
      isAuthorized: true,
      multyDeliveryAddressList: [],
      weightShipment: null,
      take: '',
      buyBalance: '',
      externalOpe: false,
      genericConsigmentNote: false,
      internalClientRfc: formValues.useGenericRFC ? GENERIC_RFC : formValues.rfc,
      payOrderByPaymentOrder: true
    }),
    [shipment, distance, duration, buildMaterials, buildAddresses]
  )

  // ============================================================
  // Submit
  // ============================================================

  const validateForm = useCallback((): boolean => {
    setSubmitted(true)

    if (!origin) {
      sileo.error({ title: 'Error', description: 'Es necesario ingresar una dirección de origen' })

      return false
    }

    if (!destination) {
      sileo.error({ title: 'Error', description: 'Es necesario ingresar una dirección de destino' })

      return false
    }

    if (routeError) {
      sileo.error({ title: 'Error', description: 'Corrige la ruta antes de continuar' })

      return false
    }

    return true
  }, [origin, destination, routeError])

  const assignFilesToShipment = useCallback(async () => {
    if (shipment.files.length === 0) return

    const dto = { shipmentId: shipment.shipmentId, filesAdd: shipment.files }
    const response = await saveFilesToShipment(dto)

    if ((response as { error?: boolean })?.error) {
      sileo.error({ title: 'Error', description: 'Error al asignar los documentos a la orden' })
    }
  }, [shipment.shipmentId, shipment.files])

  const onSubmit = useCallback(
    async (formValues: FormValues) => {
      if (!validateForm()) return

      setLoading(true)

      try {
        const dto = buildShipmentDTO(formValues)
        const isEdit = typeFlow === TypeFlowEnum.EDIT

        if (isEdit) {
          await updateShipment(dto)
          sileo.success({ title: 'Éxito', description: 'Orden actualizada correctamente' })
        } else {
          await createShipment(dto)
          sileo.success({ title: 'Éxito', description: 'Orden creada correctamente' })
        }

        await assignFilesToShipment()
        setShipment(DefaultShipment)
        router.push(getLocalizedUrl('/shipments/board', locale as Locale))
      } catch {
        sileo.error({ title: 'Error', description: `Error al ${typeFlow === TypeFlowEnum.EDIT ? 'actualizar' : 'crear'} la orden` })
      } finally {
        setLoading(false)
      }
    },
    [validateForm, buildShipmentDTO, typeFlow, assignFilesToShipment, setShipment, router, locale]
  )

  // ============================================================
  // Handlers de toggles
  // ============================================================

  const handleToggleManeuver = useCallback(
    (checked: boolean) => {
      setManeuverEnabled(checked)
      setValue('requireManeuver', checked)
      setValue('maneuverDescription', '')
    },
    [setValue]
  )

  const handleToggleGenericRFC = useCallback(
    (checked: boolean) => {
      setUseGenericRFC(checked)
      setValue('useGenericRFC', checked)
      setValue('rfc', '')
    },
    [setValue]
  )

  // ============================================================
  // Regresar guardando direcciones
  // ============================================================

  const handleSaveAndPrev = useCallback(() => {
    const tempAddress: AddressShipment[] = []

    if (origin) {
      tempAddress.push({
        address: origin.formatted_address,
        state: origin.state,
        postalCode: origin.postal_code,
        externalNumber: '',
        addresType: 'ORIGEN',
        demarcation: '',
        indications: '',
        internalNumber: '',
        latitude: origin.location.lat.toString(),
        longitude: origin.location.lng.toString(),
        shipmentAddressId: origin.shipmentAddressId,
        stateClave: false,
        town: ''
      })
    }

    if (destination) {
      tempAddress.push({
        address: destination.formatted_address,
        state: destination.state,
        postalCode: destination.postal_code,
        externalNumber: '',
        addresType: 'DESTINO',
        demarcation: '',
        indications: '',
        internalNumber: '',
        latitude: destination.location.lat.toString(),
        longitude: destination.location.lng.toString(),
        shipmentAddressId: destination.shipmentAddressId,
        stateClave: false,
        town: ''
      })
    }

    setShipment({ ...shipment, origin, destination, address: tempAddress })
    handlePrev()
  }, [origin, destination, shipment, setShipment, handlePrev])

  // ============================================================
  // Helpers de formato
  // ============================================================

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)

    return `${hours}h ${minutes}m`
  }

  // ============================================================
  // Render
  // ============================================================

  return (
    <div className='mbe-5'>
      {loading && <Spinner />}

      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={6} sx={{ mt: 1 }}>

          {/* === DIRECCIONES === */}
          <Grid size={12}>
            <Typography variant='h5'>Direcciones</Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <InputSearchPlace label='Dirección de origen' address={origin} setAddress={setOrigin} submit={submitted} />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            {!origin ? (
              <Typography sx={{ textAlign: 'center', fontWeight: 'bold', mt: 6 }}>
                Por favor ingresa la dirección de origen
              </Typography>
            ) : (
              <InputSearchPlace label='Dirección de destino' address={destination} setAddress={setDestination} submit={submitted} />
            )}
          </Grid>

          {/* Mapa */}
          <Grid size={12} sx={{ mt: 2 }}>
            <ShipmentStep3Map
              originLongitude={origin?.location?.lng || 0}
              originLatitude={origin?.location?.lat || 0}
              destinationLongitude={destination?.location?.lng || 0}
              destinationLatitude={destination?.location?.lat || 0}
              routeMap={route}
              routeError={routeError}
            />
          </Grid>

          {/* Info de ruta + leyenda */}
          <Grid size={{ xs: 12, sm: 4 }}>
            <CustomTextField value={`${(distance / 1000).toFixed(2)} KM`} fullWidth label='Distancia estimada' disabled />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <CustomTextField value={formatDuration(duration)} fullWidth label='Tiempo estimado' disabled />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ ...LEGEND_ICON_SX, backgroundColor: '#2E7D32' }}>
                <i className='tabler-map-pin-filled' style={{ fontSize: 14, color: 'white' }} />
              </Box>
              <Typography variant='body2'>Origen</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ ...LEGEND_ICON_SX, backgroundColor: '#E53935' }}>
                <i className='tabler-flag-filled' style={{ fontSize: 14, color: 'white' }} />
              </Box>
              <Typography variant='body2'>Destino</Typography>
            </Box>
          </Grid>

          {/* === MANIOBRA === */}
          <Grid size={12}>
            <Divider sx={{ my: 1 }} />
          </Grid>

          <Grid size={{ xs: 12, sm: 4 }}>
            <Controller
              name='requireManeuver'
              control={control}
              render={({ field: { value } }) => (
                <FormControlLabel
                  control={<Switch checked={value} onChange={e => handleToggleManeuver(e.target.checked)} />}
                  label='¿Requiere maniobra?'
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 8 }}>
            <Controller
              name='maneuverDescription'
              control={control}
              rules={{ required: maneuverEnabled }}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                  rows={3}
                  multiline
                  value={value}
                  onChange={onChange}
                  fullWidth
                  label='Maniobra'
                  disabled={!maneuverEnabled}
                  placeholder='Ejem: Se requiere un montacargas'
                  {...(errors.maneuverDescription && { error: true, helperText: 'Este campo es requerido' })}
                />
              )}
            />
          </Grid>

          {/* === CARTA PORTE === */}
          <Grid size={12}>
            <Divider sx={{ my: 1 }} />
            <Typography variant='h5'>Carta porte</Typography>
          </Grid>

          <Grid size={{ xs: 12, sm: 4 }}>
            <Controller
              name='useGenericRFC'
              control={control}
              render={({ field: { value } }) => (
                <FormControlLabel
                  control={<Switch checked={value} onChange={e => handleToggleGenericRFC(e.target.checked)} />}
                  label='¿Usar RFC genérico?'
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 8 }}>
            {useGenericRFC ? (
              <Typography variant='body2' sx={{ textAlign: 'justify', maxWidth: '600px' }}>
                Se procederá a establecer el RFC genérico (XAXX010101000) como parámetro predeterminado durante el proceso de creación de la carta porte.
              </Typography>
            ) : (
              <Controller
                name='rfc'
                control={control}
                rules={{ required: 'El RFC es obligatorio', pattern: { value: RFC_REGEX, message: 'RFC no válido' } }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    value={value}
                    onChange={e => onChange(e.target.value.toUpperCase())}
                    fullWidth
                    label='RFC del cliente'
                    placeholder='Ejem: XAXX010101000'
                    {...(errors.rfc && { error: true, helperText: errors.rfc.message })}
                  />
                )}
              />
            )}
          </Grid>

          {/* === BOTONES === */}
          <Grid size={12} className='flex justify-between' sx={{ mt: 2 }}>
            <Button
              variant='tonal'
              color='secondary'
              onClick={handleSaveAndPrev}
              disabled={loading}
              startIcon={<DirectionalIcon ltrIconClass='tabler-arrow-left' rtlIconClass='tabler-arrow-right' />}
            >
              Cancelar
            </Button>
            <LoadingButton
              variant='contained'
              type='submit'
              loading={loading}
              disabled={!!routeError}
              endIcon={<DirectionalIcon ltrIconClass='tabler-device-floppy' rtlIconClass='tabler-arrow-left' />}
            >
              Guardar
            </LoadingButton>
          </Grid>
        </Grid>
      </form>
    </div>
  )
}
