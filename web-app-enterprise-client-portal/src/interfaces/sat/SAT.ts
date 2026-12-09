export interface ITaxRegime extends Common {
  catalogTaxRegimeId: number
}

export interface IUseCFDI extends Common {
  catalogUseCfdiId: number
}

interface Common {
  clave: string
  description: string
  moral: boolean
  physical: boolean
}

export interface IKeyUnitAndKeyProduct {
  clave: string
  descripcion: string
  dangerMaterial?: string // 1 = confirmed dangerous, 0.1 = potentially dangerous, 0 = not dangerous
}

export interface IDangerMaterial {
  claveMaterialPeligroso: string
  descripcion: string
  claseDiv: string
  id: string
}

export interface IInputSATCatalog {
  label: string
  option: string
  setOption: (option: string) => void
  inputEnum: InputSatCatalogEnum
  submit: boolean
  setIsDangerMaterial?: (isDangerMaterial: boolean) => void
}

export enum InputSatCatalogEnum {
  PRODUCT = 'product',
  UNIT = 'unit',
  DANGER_MATERIAL = 'dangerMaterial'
}

export interface IPackaging {
  claveSAT: string
  descripcion: string
}

export const PackagingCatalog: IPackaging[] = [
  { "claveSAT": "1A1", "descripcion": "Bidones (Tambores) de Acero 1 de tapa no desmontable" },
  { "claveSAT": "1A2", "descripcion": "Bidones (Tambores) de Acero 1 de tapa desmontable" },
  { "claveSAT": "1B1", "descripcion": "Bidones (Tambores) de Aluminio de tapa no desmontable" },
  { "claveSAT": "1B2", "descripcion": "Bidones (Tambores) de Aluminio de tapa desmontable" },
  { "claveSAT": "1D", "descripcion": "Bidones (Tambores) de Madera contrachapada" },
  { "claveSAT": "1G", "descripcion": "Bidones (Tambores) de Cartón" },
  { "claveSAT": "1H1", "descripcion": "Bidones (Tambores) de Plástico de tapa no desmontable" },
  { "claveSAT": "1H2", "descripcion": "Bidones (Tambores) de Plástico de tapa desmontable" },
  { "claveSAT": "1N1", "descripcion": "Bidones (Tambores) de Metal que no sea acero ni aluminio de tapa no desmontable" },
  { "claveSAT": "1N2", "descripcion": "Bidones (Tambores) de Metal que no sea acero ni aluminio de tapa desmontable" },
  { "claveSAT": "3A1", "descripcion": "Jerricanes (Porrones) de Acero de tapa no desmontable" },
  { "claveSAT": "3A2", "descripcion": "Jerricanes (Porrones) de Acero de tapa desmontable" },
  { "claveSAT": "3B1", "descripcion": "Jerricanes (Porrones) de Aluminio de tapa no desmontable" },
  { "claveSAT": "3B2", "descripcion": "Jerricanes (Porrones) de Aluminio de tapa desmontable" },
  { "claveSAT": "3H1", "descripcion": "Jerricanes (Porrones) de Plástico de tapa no desmontable" },
  { "claveSAT": "3H2", "descripcion": "Jerricanes (Porrones) de Plástico de tapa desmontable" },
  { "claveSAT": "4A", "descripcion": "Cajas de Acero" },
  { "claveSAT": "4B", "descripcion": "Cajas de Aluminio" },
  { "claveSAT": "4C1", "descripcion": "Cajas de Madera natural ordinaria" },
  { "claveSAT": "4C2", "descripcion": "Cajas de Madera natural de paredes a prueba de polvos (estancas a los pulverulentos)" },
  { "claveSAT": "4D", "descripcion": "Cajas de Madera contrachapada" },
  { "claveSAT": "4F", "descripcion": "Cajas de Madera reconstituida" },
  { "claveSAT": "4G", "descripcion": "Cajas de Cartón" },
  { "claveSAT": "4H1", "descripcion": "Cajas de Plástico Expandido" },
  { "claveSAT": "4H2", "descripcion": "Cajas de Plástico Rígido" },
  { "claveSAT": "5H1", "descripcion": "Sacos (Bolsas) de Tejido de plástico sin forro ni revestimientos interiores" },
  { "claveSAT": "5H2", "descripcion": "Sacos (Bolsas) de Tejido de plástico a prueba de polvos (estancos a los pulverulentos)" },
  { "claveSAT": "5H3", "descripcion": "Sacos (Bolsas) de Tejido de plástico resistente al agua" },
  { "claveSAT": "5H4", "descripcion": "Sacos (Bolsas) de Película de plástico" },
  { "claveSAT": "5L1", "descripcion": "Sacos (Bolsas) de Tela sin forro ni revestimientos interiores" },
  { "claveSAT": "5L2", "descripcion": "Sacos (Bolsas) de Tela a prueba de polvos (estancos a los pulverulentos)" },
  { "claveSAT": "5L3", "descripcion": "Sacos (Bolsas) de Tela resistentes al agua" },
  { "claveSAT": "5M1", "descripcion": "Sacos (Bolsas) de Papel de varias hojas" },
  { "claveSAT": "5M2", "descripcion": "Sacos (Bolsas) de Papel de varias hojas, resistentes al agua" },
  { "claveSAT": "7H1", "descripcion": "Bultos de Plástico" },
  { "claveSAT": "7L1", "descripcion": "Bultos de Tela" },
  { "claveSAT": "Z01", "descripcion": "No aplica" }
]
