/**
 * Configuración de Mapbox. Los valores se leen exclusivamente de variables de entorno.
 */
export const MAPBOX_ACCESS_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? ''

export const MAPBOX_STYLE = process.env.NEXT_PUBLIC_MAPBOX_STYLE || 'mapbox://styles/mapbox/streets-v12'

/** Coordenadas centrales de México para vista inicial del mapa */
export const MEXICO_CENTER = {
  latitude: 23.6345,
  longitude: -102.5528,
  zoom: 4
}
