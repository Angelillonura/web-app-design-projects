export async function getCatalogTaxRegimen() {
  const res = await fetch(
    '/api/sat/get-catalogs-tax_regime'
  )

  return res.json()
}

export async function getCatalogUseCFDI() {
  const res = await fetch(
    '/api/sat/get-catalogs-use-cfdi'
  )

  return res.json()
}

export async function getCatalogKeyUnit(search: string) {
  const res = await fetch(
    `/api/sat/get-key-unit?page=0&size=50&search=${search}`
  )

  return res.json()
}

export async function getCatalogKeyProduct(search: string) {
  const res = await fetch(
    `/api/sat/get-key-product?page=0&size=50&search=${search}`
  )

  return res.json()
}

export async function getCatalogDangerMaterial(search: string) {
  const res = await fetch(
    `/api/sat/get-danger-material?page=0&size=50&search=${search}`
  )

  return res.json()
}
