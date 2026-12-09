'use client'

import { useState, useEffect, useRef } from 'react'

import { Alert, Box } from '@mui/material'
import 'mapbox-gl/dist/mapbox-gl.css'
import Map, { NavigationControl, Marker, Source, Layer, type MapRef } from 'react-map-gl/mapbox'
import mapboxgl from 'mapbox-gl'

import { MAPBOX_ACCESS_TOKEN, MAPBOX_STYLE } from '@/config/mapbox'

interface ShipmentStep3MapProps {
  originLongitude: number
  originLatitude: number
  destinationLongitude: number
  destinationLatitude: number
  routeMap: GeoJSON.Geometry | null
  routeError?: string | null
}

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

export const ShipmentStep3Map = ({
                                   originLongitude,
                                   originLatitude,
                                   destinationLongitude,
                                   destinationLatitude,
                                   routeMap,
                                   routeError
                                 }: ShipmentStep3MapProps) => {
  const mapRef = useRef<MapRef>(null)

  const [viewState, setViewState] = useState({
    longitude: originLongitude || -102.5528,
    latitude: originLatitude || 23.6345,
    zoom: 5
  })

  // Centrar mapa al cambiar origen/destino si no hay ruta todavía
  useEffect(() => {
    if (originLongitude && originLatitude && !routeMap) {
      setViewState(prev => ({ ...prev, longitude: originLongitude, latitude: originLatitude, zoom: 12 }))
    }
  }, [originLongitude, originLatitude, routeMap])

  // Ajustar vista a la ruta completa
  useEffect(() => {
    if (!routeMap || !mapRef.current || !('coordinates' in routeMap)) return

    const coordinates = (routeMap as GeoJSON.LineString).coordinates

    if (coordinates.length === 0) return

    const bounds = coordinates.reduce(
      (b, coord) => b.extend(coord as [number, number]),
      new mapboxgl.LngLatBounds(coordinates[0] as [number, number], coordinates[0] as [number, number])
    )

    mapRef.current.fitBounds(bounds, { padding: 50, duration: 1000 })
  }, [routeMap])

  // Wrap Geometry en un GeoJSON Feature para que Source lo acepte correctamente
  const routeGeoJSON: GeoJSON.Feature | null = routeMap
    ? {
      type: 'Feature',
      properties: {},
      geometry: routeMap
    }
    : null

  return (
    <Box>
      {routeError && (
        <Alert
          severity='warning'
          icon={<i className='tabler-alert-triangle' style={{ fontSize: 20 }} />}
          sx={{ mb: 2 }}
        >
          {routeError}
        </Alert>
      )}

      <Box sx={{ height: '400px', width: '100%', border: '1px solid', borderColor: routeError ? 'warning.main' : 'divider', borderRadius: 2, overflow: 'hidden' }}>
        <Map
          ref={mapRef}
          mapboxAccessToken={MAPBOX_ACCESS_TOKEN}
          {...viewState}
          onMove={evt => setViewState(evt.viewState)}
          mapStyle={MAPBOX_STYLE}
          style={{ width: '100%', height: '100%' }}
        >
          {originLongitude !== 0 && originLatitude !== 0 && (
            <Marker longitude={originLongitude} latitude={originLatitude}>
              <Box sx={{ ...MARKER_ICON_SX, backgroundColor: '#2E7D32' }}>
                <i className='tabler-map-pin-filled' style={{ fontSize: 18, color: 'white' }} />
              </Box>
            </Marker>
          )}

          {destinationLongitude !== 0 && destinationLatitude !== 0 && (
            <Marker longitude={destinationLongitude} latitude={destinationLatitude}>
              <Box sx={{ ...MARKER_ICON_SX, backgroundColor: '#E53935' }}>
                <i className='tabler-flag-filled' style={{ fontSize: 18, color: 'white' }} />
              </Box>
            </Marker>
          )}

          {routeGeoJSON && (
            <Source id='route' type='geojson' data={routeGeoJSON}>
              <Layer
                id='route-line'
                type='line'
                layout={{ 'line-join': 'round', 'line-cap': 'round' }}
                paint={{ 'line-color': routeError ? '#ED6C02' : '#3887be', 'line-width': 5, 'line-opacity': 0.75 }}
              />
            </Source>
          )}

          <NavigationControl position='top-left' />
        </Map>
      </Box>
    </Box>
  )
}
