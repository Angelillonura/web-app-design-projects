'use client'

import { useState, useEffect, useCallback } from 'react'

import { useRouter, useParams } from 'next/navigation'

import { CircularProgress, Stepper, Typography } from '@mui/material'
import type { StepProps } from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import MuiStep from '@mui/material/Step'
import { styled } from '@mui/material/styles'
import classnames from 'classnames'
import { sileo } from 'sileo'

import type { Locale } from '@configs/i18n'
import CustomAvatar from '@core/components/mui/Avatar'
import StepperWrapper from '@/@core/styles/stepper'

import { ShipmentStep1 } from '../steps/ShipmentStep1/ShipmentStep1'
import { ShipmentStep2 } from '../steps/ShipmentStep2/ShipmentStep2'
import { ShipmentStep3 } from '../steps/ShipmentStep3/ShipmentStep3'

import { getLocalizedUrl } from '@/utils/i18n'
import { getSingleShipment } from '@/services//shipment/shipment.service'

import type { IShipment } from '@/interfaces/shipment/Shipment'
import { TypeActions, TypeAddress } from '@/interfaces/shipment/Shipment'
import { generateShipmentUUID, type TypeFlowEnum } from '@/interfaces/shipment/ShipmentStep'
import type { IPlacesResponse } from '@/components/shipments/search-place/InterfacesInputSearchPlace'

// ============================================================
// Configuración de steps
// ============================================================

const steps = [
  { title: 'Paso 1', icon: 'tabler-box', subtitle: 'Registro de materiales' },
  { title: 'Paso 2', icon: 'tabler-building-factory-2', subtitle: 'Selección de empresa' },
  { title: 'Paso 3', icon: 'tabler-map-pins', subtitle: 'Direcciones' }
]

// ============================================================
// Styled Step
// ============================================================

const Step = styled(MuiStep)<StepProps>(({ theme }) => ({
  paddingInline: theme.spacing(7),
  paddingBlock: theme.spacing(1),
  '& + i': { color: theme.palette.text.secondary },
  '&:first-of-type': { paddingInlineStart: 0 },
  '&:last-of-type': { paddingInlineEnd: 0 },
  '& .MuiStepLabel-iconContainer': { display: 'none' },
  '&.Mui-completed .step-title, &.Mui-completed .step-subtitle': {
    color: theme.palette.text.disabled
  },
  '&.Mui-completed + i': { color: theme.palette.primary.main },
  [theme.breakpoints.down('md')]: {
    padding: 0,
    ':not(:last-of-type)': { marginBlockEnd: theme.spacing(6) }
  }
}))

// ============================================================
// Componente principal
// ============================================================

export const NewShipment = ({ typeAction, idShipment }: { typeAction: string; idShipment?: string }) => {
  const router = useRouter()
  const { lang: locale } = useParams()

  const [activeStep, setActiveStep] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [shipment, setShipment] = useState<IShipment | null>(null)

  // ============================================================
  // Navegación de steps
  // ============================================================

  const handleNext = useCallback(() => {
    setActiveStep(prev => prev + 1)
  }, [])

  const handlePrev = useCallback(() => {
    setActiveStep(prev => (prev !== 0 ? prev - 1 : prev))
  }, [])

  const handleStep = useCallback((step: number) => () => {
    setActiveStep(step)
  }, [])

  // ============================================================
  // Carga de datos para edición
  // ============================================================

  const fetchShipmentForEdit = useCallback(
    async (id: string) => {
      setIsLoading(true)

      try {
        const data = await getSingleShipment(id)

        if (!data) return

        // No se puede editar si ya tiene operador asignado
        if (data.memberId != null) {
          sileo.error({ title: 'Error', description: 'No puedes editar una orden que ya ha sido asignada a un operador' })
          router.push(getLocalizedUrl('/shipments/board', locale as Locale))

          return
        }

        setShipment({
          shipmentId: data.shipmentId,
          companyId: data.companyId,
          address: data.address,
          startDate: new Date(data.shipmentDateStart),
          endDate: new Date(data.shipmentDateEnd),
          destination: data.address.find(a => a.addresType === TypeAddress.DESTINATION) as unknown as IPlacesResponse,
          origin: data.address.find(a => a.addresType === TypeAddress.ORIGIN) as unknown as IPlacesResponse,
          materials: data.material,
          permitionsDescription: data.permitionsDescription,
          files: data.listDocumentOperator as unknown as IShipment['files']
        })
      } catch {
        sileo.error({ title: 'Error', description: 'Error al obtener los detalles de la orden' })
      } finally {
        setIsLoading(false)
      }
    },
    [router, locale]
  )

  useEffect(() => {
    if (typeAction === TypeActions.EDIT && idShipment) {
      fetchShipmentForEdit(idShipment)
    } else if (typeAction === TypeActions.ADD) {
      setShipment({
        shipmentId: generateShipmentUUID(),
        companyId: '',
        address: [],
        startDate: '',
        endDate: '',
        destination: null,
        origin: null,
        materials: [],
        permitionsDescription: '',
        files: []
      })
    }
  }, [typeAction, idShipment, fetchShipmentForEdit])

  // ============================================================
  // Render del step activo
  // ============================================================

  const renderStepContent = () => {
    if (!shipment) return null

    switch (activeStep) {
      case 0:
        return (
          <ShipmentStep1
            handleNext={handleNext}
            shipment={shipment}
            setShipment={setShipment}
            typeFlow={typeAction as TypeFlowEnum}
          />
        )
      case 1:
        return (
          <ShipmentStep2
            handleNext={handleNext}
            handlePrev={handlePrev}
            shipment={shipment}
            setShipment={setShipment}
            typeFlow={typeAction as TypeFlowEnum}
          />
        )
      case 2:
        return (
          <ShipmentStep3
            handlePrev={handlePrev}
            shipment={shipment}
            setShipment={setShipment}
            typeFlow={typeAction as TypeFlowEnum}
          />
        )
      default:
        return null
    }
  }

  // Loading state
  if (isLoading || shipment === null) {
    return (
      <div className='flex justify-center items-center' style={{ minHeight: '50vh' }}>
        <CircularProgress />
      </div>
    )
  }

  // ============================================================
  // Render
  // ============================================================

  return (
    <div className='flex flex-1 justify-center items-center bs-full bg-backgroundPaper'>
      <StepperWrapper className='p-6 sm:p-8 mbs-11 sm:mbs-14 lg:mbs-0'>
        <Stepper activeStep={activeStep} className='mbe-6 md:mbe-12'>
          {steps.map((step, index) => (
            <Step key={index} onClick={handleStep(index)}>
              <StepLabel>
                <div className='step-label'>
                  <CustomAvatar
                    variant='rounded'
                    skin={activeStep === index ? 'filled' : 'light'}
                    {...(activeStep >= index && { color: 'primary' })}
                    {...(activeStep === index && { className: 'shadow-primarySm' })}
                    size={38}
                  >
                    <i className={classnames(step.icon, 'text-[22px]')} />
                  </CustomAvatar>
                  <div>
                    <Typography className='step-title'>{step.title}</Typography>
                    <Typography className='step-subtitle'>{step.subtitle}</Typography>
                  </div>
                </div>
              </StepLabel>
            </Step>
          ))}
        </Stepper>

        {renderStepContent()}
      </StepperWrapper>
    </div>
  )
}

// export default NewShipment
