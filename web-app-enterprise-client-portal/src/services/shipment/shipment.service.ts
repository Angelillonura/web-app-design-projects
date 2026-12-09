import type { ShipmentResponse } from '@/interfaces/shipment/Shipment'

// ============================================================
// Helper
// ============================================================

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init)

  if (!res.ok) {
    const body = await res.json().catch(() => ({}))

    throw { status: res.status, message: body.message || 'Error del servidor', error: true }
  }

  return res.json()
}

// ============================================================
// Geocoding (catálogos)
// ============================================================

/** Busca lugares por nombre para autocompletar direcciones */
export async function getPlaces4Shipment(place: string) {
  return fetchJson(`/api/shipments/geocoding/${encodeURIComponent(place)}`)
}

// ============================================================
// CRUD de Shipments
// ============================================================

/** Crea una nueva orden de trabajo (shipment) */
export async function createShipment(dto: Record<string, unknown>) {
  return fetchJson('/api/shipments/create', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto)
  })
}

/** Actualiza una orden de trabajo existente */
export async function updateShipment(dto: Record<string, unknown>) {
  return fetchJson('/api/shipments/update', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto)
  })
}

/** Obtiene una orden de trabajo individual (para edición) */
export async function getSingleShipment(idShipment: string) {
  return fetchJson<ShipmentResponse>(`/api/shipments/order/${idShipment}`)
}

/** Obtiene el detalle completo de una orden de trabajo */
export async function getShipmentDetail(idShipment: string) {
  return fetchJson<ShipmentResponse>(`/api/shipments/detail/${idShipment}`)
}

// ============================================================
// Board (Kanban)
// ============================================================

/** Obtiene las órdenes de trabajo para el tablero kanban */
export async function getShipmentBoard() {
  return fetchJson('/api/shipments/board')
}

// ============================================================
// Archivos
// ============================================================

/**
 * Sube un archivo temporal a una orden de trabajo.
 * Envía FormData al API route proxy que lo forwadea al backend.
 */
export async function uploadFileToShipment(dto: FormData) {
  return fetchJson('/api/shipments/upload', {
    method: 'POST',
    body: dto
  })
}

/** Asigna archivos subidos a una orden de trabajo */
export async function saveFilesToShipment(dto: { shipmentId: string; filesAdd: unknown[] }) {
  return fetchJson('/api/shipments/files', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto)
  })
}

/** Elimina un archivo de una orden de trabajo */
export async function deleteShipmentFile(fileId: string) {
  return fetchJson(`/api/shipments/files/${fileId}`, {
    method: 'DELETE'
  })
}

// ============================================================
// Tracking
// ============================================================

/** Obtiene la ubicación en tiempo real del camión */
export async function getTruckLocation(shipmentId: string) {
  return fetchJson(`/api/shipments/truck-location/${shipmentId}`)
}

// ============================================================
// Confirmación de entrega
// ============================================================

/** Obtiene el modelo de confirmación de entrega */
export async function getShipmentDeliveryModel(shipmentId: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_PUBLIC_SERVICES_URL}/shipments/get-delivery-confirmation/${shipmentId}`
  )

  if (!res.ok) throw new Error('Error al obtener datos de confirmación')

  return res.json()
}

/** Envía la confirmación de entrega con archivos */
export async function sendDeliveryConfirmation(formData: FormData) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_PUBLIC_SERVICES_URL}/shipments/delivery-confirmation`,
    { method: 'POST', body: formData }
  )

  const result = await response.json()

  return { ...result, status: response.status }
}
