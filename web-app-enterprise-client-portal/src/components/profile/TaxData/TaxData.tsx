'use client'

import { useCallback, useEffect, useState } from 'react'

import { Button, CircularProgress, Grid } from '@mui/material'

import { ModalTaxData } from '@/components/profile/ModalTaxData'
import type { ClientDTO } from '@/interfaces/profile/TaxData'
import type { ITaxRegime, IUseCFDI } from '@/interfaces/sat/SAT'
import { getTaxData } from '@/services/profile'
import { getCatalogTaxRegimen, getCatalogUseCFDI } from '@/services/sat'
import './TaxData.css'

/**
 * Componente para visualizar y gestionar la información fiscal del cliente
 *
 * Características:
 * - Carga datos fiscales del cliente desde el backend
 * - Carga catálogos SAT (Régimen Fiscal y Uso CFDI)
 * - Valida que la información esté completa
 * - Permite actualizar datos mediante modal
 * - Resuelve descripciones de catálogos SAT
 */
export const TaxData = () => {
  // Estados principales
  const [client, setClient] = useState<ClientDTO | null>(null)
  const [catalogTaxRegime, setCatalogTaxRegime] = useState<ITaxRegime[]>([])
  const [catalogUseCFDI, setCatalogUseCFDI] = useState<IUseCFDI[]>([])

  // Estados de UI
  const [completeInformation, setCompleteInformation] = useState(false)
  const [openModal, setOpenModal] = useState(false)
  const [refresh, setRefresh] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  /**
   * Valida que todos los campos requeridos del cliente estén completos
   */
  const validateData = useCallback((data: ClientDTO): boolean => {
    const requiredFields = [
      data.businessName,
      data.email,
      data.fiscalRegime,
      data.lastName,
      data.motherLastName,
      data.name,
      data.phone,
      data.rfcReceptor,
      data.taxResidence,
      data.useCFDI
    ]

    return requiredFields.every(
      field => field !== null && field !== undefined && field !== ''
    )
  }, [])

  /**
   * Resuelve el texto completo del régimen fiscal
   */
  const resolveFiscalRegimeText = useCallback((fiscalRegime: string): string => {
    if (!fiscalRegime) return ''

    const regime = catalogTaxRegime.find(r =>
      r.clave?.toString().trim() === fiscalRegime.toString().trim()
    )

    return regime ? `${fiscalRegime} - ${regime.description}` : fiscalRegime
  }, [catalogTaxRegime])

  /**
   * Resuelve el texto completo del uso de CFDI
   */
  const resolveUseCFDIText = useCallback((useCFDI: string): string => {
    if (!useCFDI) return ''

    const use = catalogUseCFDI.find(u =>
      u.clave?.toString().trim() === useCFDI.toString().trim()
    )

    return use ? `${useCFDI} - ${use.description}` : useCFDI
  }, [catalogUseCFDI])

  /**
   * Carga los datos fiscales del cliente
   */
  const fetchClientData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await getTaxData()

      setClient(response)
      setCompleteInformation(validateData(response))
    } catch (err: any) {
      setError(err.message || 'Error al cargar la información fiscal')

    } finally {
      setLoading(false)
    }
  }, [validateData])

  /**
   * Carga los catálogos del SAT
   */
  const fetchCatalogs = useCallback(async () => {
    try {
      const [taxRegimeRes, useCFDIRes] = await Promise.all([
        getCatalogTaxRegimen(),
        getCatalogUseCFDI()
      ])

      setCatalogTaxRegime(taxRegimeRes as ITaxRegime[])
      setCatalogUseCFDI(useCFDIRes as IUseCFDI[])

    } catch (err) {
      console.error('Error al cargar catálogos:', err)
    }
  }, [])

  /**
   * Abre el modal para editar información
   */
  const handleOpenModal = useCallback(() => {
    setOpenModal(true)
  }, [])

  /**
   * Efecto para cargar datos iniciales
   */
  useEffect(() => {

    //throw new Error('Test error in TaxData component') // Prueba de error para el boundary
    fetchClientData()
    fetchCatalogs()
  }, [fetchClientData, fetchCatalogs])

  /**
   * Efecto para recargar datos cuando se solicita refresh
   */
  useEffect(() => {
    if (refresh) {
      fetchClientData()
      setRefresh(false)
    }
  }, [refresh, fetchClientData])

  // Estados de carga
  if (loading) {
    return (
      <Grid container justifyContent="center" alignItems="center" sx={{ minHeight: 200 }}>
        <CircularProgress />
      </Grid>
    )
  }

  // Estados de error
  if (error) {
    throw error;
  }

  // Estado sin datos
  if (!client) {
    return null
  }

  // Render de información incompleta
  if (!completeInformation) {
    return (
      <div className="container" style={{ marginTop: '2.5rem' }}>
        <div className="header">
          <h5>Información fiscal</h5>
        </div>

        <div className="emptyState">
          <h6>
            Vaya, parece que aún no has ingresado tus datos fiscales.
          </h6>

          <Button
            variant="contained"
            onClick={handleOpenModal}
            sx={{ mt: 2 }}
          >
            Agregar datos fiscales
          </Button>
        </div>

        <ModalTaxData
          openModal={openModal}
          setOpenModal={setOpenModal}
          client={client}
          setRefresh={setRefresh}
        />
      </div>
    )
  }

  // Render de información completa
  return (
    <div className="container" style={{ marginTop: '2.5rem' }}>
      <div className="header">
        <h5>Información fiscal</h5>
      </div>

      <div className="gridContainer">
        {/* Nombre */}
        <div className="item">
          <div className="iconContainer">
            <i className="tabler-user" />
          </div>
          <div className="textContainer">
            <span className="value">{client.name}</span>
            <span className="label">Nombre</span>
          </div>
        </div>

        {/* Apellidos */}
        <div className="item">
          <div className="iconContainer">
            <i className="tabler-users" />
          </div>
          <div className="textContainer">
            <span className="value">{client.lastName} {client.motherLastName}</span>
            <span className="label">Apellidos</span>
          </div>
        </div>

        {/* Email */}
        <div className="item">
          <div className="iconContainer">
            <i className="tabler-mail" />
          </div>
          <div className="textContainer">
            <span className="value">{client.email}</span>
            <span className="label">Email</span>
          </div>
        </div>

        {/* RFC */}
        <div className="item">
          <div className="iconContainer">
            <i className="tabler-id" />
          </div>
          <div className="textContainer">
            <span className="value">{client.rfcReceptor}</span>
            <span className="label">RFC</span>
          </div>
        </div>

        {/* Razón Social */}
        <div className="item">
          <div className="iconContainer">
            <i className="tabler-building" />
          </div>
          <div className="textContainer">
            <span className="value">{client.businessName}</span>
            <span className="label">Nombre y/o Denominación</span>
          </div>
        </div>

        {/* Teléfono */}
        <div className="item">
          <div className="iconContainer">
            <i className="tabler-phone" />
          </div>
          <div className="textContainer">
            <span className="value">
              {client.phone ? client.phone.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2 $3') : ''}
            </span>
            <span className="label">Teléfono</span>
          </div>
        </div>

        {/* Régimen Fiscal */}
        <div className="item">
          <div className="iconContainer">
            <i className="tabler-gavel" />
          </div>
          <div className="textContainer">
            <span className="value">
              {client.fiscalRegime && resolveFiscalRegimeText(client.fiscalRegime)}
            </span>
            <span className="label">Régimen fiscal</span>
          </div>
        </div>

        {/* Uso CFDI */}
        <div className="item">
          <div className="iconContainer">
            <i className="tabler-file-description" />
          </div>
          <div className="textContainer">
            <span className="value">
              {client.useCFDI && resolveUseCFDIText(client.useCFDI)}
            </span>
            <span className="label">Uso de CFDI</span>
          </div>
        </div>

        {/* Residencia Fiscal */}
        <div className="item">
          <div className="iconContainer">
            <i className="tabler-map-pin" />
          </div>
          <div className="textContainer">
            <span className="value">{client.taxResidence}</span>
            <span className="label">Residencia fiscal</span>
          </div>
        </div>
      </div>

      <div className="actionButton">
        <Button
          variant="contained"
          onClick={handleOpenModal}
        >
          Actualizar información
        </Button>
      </div>

      {/* Modal de edición */}
      <ModalTaxData
        openModal={openModal}
        setOpenModal={setOpenModal}
        client={client}
        setRefresh={setRefresh}
      />
    </div>
  )
}
