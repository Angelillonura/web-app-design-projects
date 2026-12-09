// ============================================================
// Interfaces del buscador de direcciones
// ============================================================

export interface ILocation {
  lat: number
  lng: number
}

export interface IPlacesResponse {
  shipmentAddressId: string
  formatted_address: string
  location: ILocation
  state: string
  postal_code: string
}

export interface IInputSearchPlaceProps {
  label: string
  address: IPlacesResponse | null
  setAddress: (address: IPlacesResponse) => void
  submit: boolean
}

// ============================================================
// Defaults
// ============================================================

export const DEFAULT_LOCATION: ILocation = {
  lat: 0,
  lng: 0
}
