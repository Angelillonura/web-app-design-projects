// ============================================================
// Facturas
// ============================================================

/** Obtiene factura y complementos de pago por shipmentId */
export async function getInvoiceAndComplementsByShipment(shipmentId: string) {
  const res = await fetch(`/api/shipments/invoice/${shipmentId}`)

  if (!res.ok) {
    const error = await res.json().catch(() => ({}))

    throw new Error(error.message || 'Error al obtener facturas')
  }

  return res.json()
}

/** Obtiene listado de facturas del cliente con paginación y rango de fechas */
export async function getInvoicesByClient(page: number, size: number, startDate: string, endDate: string) {
  const params = new URLSearchParams({
    start: startDate,
    end: endDate,
    page: page.toString(),
    size: size.toString()
  })

  const res = await fetch(`/api/shipments/invoice?${params}`)

  if (!res.ok) {
    const error = await res.json().catch(() => ({}))

    throw new Error(error.message || 'Error al obtener listado de facturas')
  }

  return res.json()
}
