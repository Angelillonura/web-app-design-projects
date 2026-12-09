export interface IStateMetadata {
  id: string
  properties: {
    name: string
    id: string
    CNTRY: string
    TYPE: string
  }
}

/** Catálogo de estados de México para carta porte */
export const MEXICO_STATES: IStateMetadata[] = [
  { id: 'MX-AGU', properties: { name: 'Aguascalientes', id: 'MX-AGU', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-BCN', properties: { name: 'Baja California', id: 'MX-BCN', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-BCS', properties: { name: 'Baja California Sur', id: 'MX-BCS', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-CAM', properties: { name: 'Campeche', id: 'MX-CAM', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-CHP', properties: { name: 'Chiapas', id: 'MX-CHP', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-CHH', properties: { name: 'Chihuahua', id: 'MX-CHH', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-CMX', properties: { name: 'Ciudad de México', id: 'MX-CMX', CNTRY: 'Mexico', TYPE: 'Federal District' } },
  { id: 'MX-COA', properties: { name: 'Coahuila', id: 'MX-COA', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-COL', properties: { name: 'Colima', id: 'MX-COL', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-DUR', properties: { name: 'Durango', id: 'MX-DUR', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-GUA', properties: { name: 'Guanajuato', id: 'MX-GUA', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-GRO', properties: { name: 'Guerrero', id: 'MX-GRO', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-HID', properties: { name: 'Hidalgo', id: 'MX-HID', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-JAL', properties: { name: 'Jalisco', id: 'MX-JAL', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-MEX', properties: { name: 'México', id: 'MX-MEX', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-MIC', properties: { name: 'Michoacán', id: 'MX-MIC', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-MOR', properties: { name: 'Morelos', id: 'MX-MOR', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-NAY', properties: { name: 'Nayarit', id: 'MX-NAY', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-NLE', properties: { name: 'Nuevo León', id: 'MX-NLE', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-OAX', properties: { name: 'Oaxaca', id: 'MX-OAX', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-PUE', properties: { name: 'Puebla', id: 'MX-PUE', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-QUE', properties: { name: 'Querétaro', id: 'MX-QUE', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-ROO', properties: { name: 'Quintana Roo', id: 'MX-ROO', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-SLP', properties: { name: 'San Luis Potosi', id: 'MX-SLP', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-SIN', properties: { name: 'Sinaloa', id: 'MX-SIN', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-SON', properties: { name: 'Sonora', id: 'MX-SON', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-TAB', properties: { name: 'Tabasco', id: 'MX-TAB', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-TAM', properties: { name: 'Tamaulipas', id: 'MX-TAM', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-TLA', properties: { name: 'Tlaxcala', id: 'MX-TLA', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-VER', properties: { name: 'Veracruz', id: 'MX-VER', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-YUC', properties: { name: 'Yucatán', id: 'MX-YUC', CNTRY: 'Mexico', TYPE: 'State' } },
  { id: 'MX-ZAC', properties: { name: 'Zacatecas', id: 'MX-ZAC', CNTRY: 'Mexico', TYPE: 'State' } }
]

/**
 * Mapeo de nombres de estados que Mapbox retorna diferente
 * al nombre esperado por el backend
 */
export const MAPBOX_STATE_ALIASES: Record<string, string> = {
  'Mexico City': 'Ciudad de México',
  'State of Mexico': 'México',
  'San Luis Potosi': 'San Luis Potosi'
}

export const MAPBOX_STATE_BACKEND_NAMES: Record<string, string> = {
  'Mexico City': 'CIUDAD DE MEXICO',
  'State of Mexico': 'ESTADO DE MEXICO'
}

/** Busca el ID del estado (MX-XXX) por nombre */
export function findStateIdByName(stateName: string): string {
  const normalizedName = MAPBOX_STATE_ALIASES[stateName] ?? stateName
  const found = MEXICO_STATES.find(s => s.properties.name === normalizedName)

  return found?.id ?? ''
}

/** Normaliza el nombre del estado para el backend */
export function normalizeStateName(stateName: string): string {
  return MAPBOX_STATE_BACKEND_NAMES[stateName] ?? stateName
}
