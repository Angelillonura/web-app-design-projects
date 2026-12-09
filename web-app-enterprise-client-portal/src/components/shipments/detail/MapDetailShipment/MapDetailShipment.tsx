'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

import { Box } from '@mui/material'

import 'mapbox-gl/dist/mapbox-gl.css'
import Map, { NavigationControl, Marker, Source, Layer, type MapRef } from 'react-map-gl/mapbox'
import mapboxgl from 'mapbox-gl'

import { MAPBOX_ACCESS_TOKEN, MAPBOX_STYLE } from '@/config/mapbox'
import { getTruckLocation } from '@/services/shipment/shipment.service'
import { ShipmentStatus } from '@/interfaces/shipment/Shipment'
import type { ITruckLocation } from '@/interfaces/shipment/Shipment'

// ============================================================
// Constantes
// ============================================================

const POLLING_INTERVAL = 10_000 // 10 segundos

const MARKER_ICON_SX = {
  width: 32,
  height: 32,
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: '2px solid white',
  boxShadow: '0 2px 6px rgba(0,0,0,0.3)'
}

// ============================================================
// Interfaces
// ============================================================

interface MapDetailShipmentProps {
  originLongitude: number
  originLatitude: number
  destinationLongitude: number
  destinationLatitude: number
  routeMap: GeoJSON.Geometry
  shipmentId: string
  shipmentStatus: ShipmentStatus | string
}

// ============================================================
// Componente
// ============================================================

const MapDetailShipment = ({
                             originLongitude,
                             originLatitude,
                             destinationLongitude,
                             destinationLatitude,
                             routeMap,
                             shipmentId,
                             shipmentStatus
                           }: MapDetailShipmentProps) => {
  const mapRef = useRef<MapRef>(null)

  const [viewState, setViewState] = useState({
    longitude: originLongitude,
    latitude: originLatitude,
    zoom: 6
  })

  const [truckLocation, setTruckLocation] = useState<ITruckLocation | null>(null)

  // ============================================================
  // Fit bounds cuando hay ruta
  // ============================================================

  useEffect(() => {
    if (!routeMap || !mapRef.current || !('coordinates' in routeMap)) return

    const coordinates = (routeMap as GeoJSON.LineString).coordinates

    const bounds = coordinates.reduce(
      (b, coord) => b.extend(coord as [number, number]),
      new mapboxgl.LngLatBounds(
        coordinates[0] as [number, number],
        coordinates[0] as [number, number]
      )
    )

    mapRef.current.fitBounds(bounds, { padding: 50, duration: 1000 })
  }, [routeMap])

  // ============================================================
  // Polling de ubicación del camión (solo EN_PROCESO)
  // ============================================================

  const fetchTruckLocation = useCallback(async () => {
    try {
      const response = await getTruckLocation(shipmentId)

      // @ts-ignore
      if (response && !('error' in response)) {
        setTruckLocation(response as ITruckLocation)
      }
    } catch {
      // Silently fail — truck marker won't show
    }
  }, [shipmentId])

  useEffect(() => {
    if (shipmentStatus !== ShipmentStatus.EN_PROCESO) return

    // Fetch inmediato + intervalo
    fetchTruckLocation()
    const interval = setInterval(fetchTruckLocation, POLLING_INTERVAL)

    return () => clearInterval(interval)
  }, [shipmentStatus, fetchTruckLocation])

  // ============================================================
  // Render
  // ============================================================

  const hasOrigin = originLongitude !== 0 && originLatitude !== 0
  const hasDestination = destinationLongitude !== 0 && destinationLatitude !== 0

  return (
    <Map
      ref={mapRef}
      mapboxAccessToken={MAPBOX_ACCESS_TOKEN}
      {...viewState}
      onMove={evt => setViewState(evt.viewState)}
      mapStyle={MAPBOX_STYLE}
      style={{
        height: '380px',
        width: '100%',
        border: '10px solid #e0dff0',
        borderRadius: '10px'
      }}
      interactive={false}
    >
      {/* Marcador Origen */}
      {hasOrigin && (
        <Marker longitude={originLongitude} latitude={originLatitude}>
          <Box sx={{ ...MARKER_ICON_SX, backgroundColor: '#2E7D32' }}>
            <i className='tabler-map-pin-filled' style={{ fontSize: 18, color: 'white' }} />
          </Box>
        </Marker>
      )}

      {/* Marcador Destino */}
      {hasDestination && (
        <Marker longitude={destinationLongitude} latitude={destinationLatitude}>
          <Box sx={{ ...MARKER_ICON_SX, backgroundColor: '#E53935' }}>
            <i className='tabler-flag-filled' style={{ fontSize: 18, color: 'white' }} />
          </Box>
        </Marker>
      )}

      {/* Marcador Camión (tiempo real) */}
      {truckLocation && (
        <Marker longitude={truckLocation.longitude} latitude={truckLocation.latitude}>
          <Box sx={{ ...MARKER_ICON_SX, backgroundColor: '#1565C0', width: 38, height: 38 }}>
            <i className='tabler-truck' style={{ fontSize: 20, color: 'white' }} />
          </Box>
        </Marker>
      )}

      {/* Ruta */}
      <Source id='detail-route' type='geojson' data={routeMap}>
        <Layer
          id='detail-route-line'
          type='line'
          layout={{ 'line-join': 'round', 'line-cap': 'round' }}
          paint={{ 'line-color': '#868886', 'line-width': 6 }}
        />
      </Source>

      <NavigationControl position='top-left' />
    </Map>
  )
}

export default MapDetailShipment
