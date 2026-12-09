'use client'

import { useCallback, useState } from 'react'

import { useRouter, useParams } from 'next/navigation'

import { Box, Stepper, Typography } from '@mui/material'
import type { StepProps } from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import MuiStep from '@mui/material/Step'
import { styled } from '@mui/material/styles'
import classnames from 'classnames'

import type { Locale } from '@configs/i18n'

import CustomAvatar from '@core/components/mui/Avatar'
import StepperWrapper from '@/@core/styles/stepper'
import { getLocalizedUrl } from '@/utils/i18n'

import { NewPaymentOrderStep1 } from '@/components/orders/NewPaymentOrderStep1'
import { NewPaymentOrderStep2 } from '@/components/orders/NewPaymentOrderStep2'

import type { ICompaniesList } from '@/interfaces/common/Companies'

// ============================================================
// Configuración de steps
// ============================================================

const steps = [
  {
    title: 'Paso 1',
    icon: 'tabler-building-factory-2',
    subtitle: 'Elige la compañía para ver sus órdenes de trabajo.'
  },
  {
    title: 'Paso 2',
    icon: 'tabler-map-pins',
    subtitle: 'Visualiza el listado completo de órdenes de trabajo.'
  }
]

// ============================================================
// Styled Step
// ============================================================

const Step = styled(MuiStep)<StepProps>(({ theme }) => ({
  paddingInline: theme.spacing(7),
  paddingBlock: theme.spacing(1),
  '& + i': {
    color: theme.palette.text.secondary
  },
  '&:first-of-type': {
    paddingInlineStart: 0
  },
  '&:last-of-type': {
    paddingInlineEnd: 0
  },
  '& .MuiStepLabel-iconContainer': {
    display: 'none'
  },
  '&.Mui-completed .step-title, &.Mui-completed .step-subtitle': {
    color: theme.palette.text.disabled
  },
  '&.Mui-completed + i': {
    color: theme.palette.primary.main
  },
  [theme.breakpoints.down('md')]: {
    padding: 0,
    ':not(:last-of-type)': {
      marginBlockEnd: theme.spacing(6)
    }
  }
}))

// ============================================================
// Componente principal
// ============================================================

export const NewPaymentOrder = () => {
  const router = useRouter()
  const { lang: locale } = useParams()

  const [activeStep, setActiveStep] = useState(0)
  const [company, setCompany] = useState<ICompaniesList | null>(null)

  // ============================================================
  // Handlers de navegación
  // ============================================================

  const handleNext = useCallback(() => {
    setActiveStep(prev => prev + 1)
  }, [])

  const handlePrev = useCallback(() => {
    if (activeStep !== 0) {
      setActiveStep(prev => prev - 1)
    }
  }, [activeStep])

  const handleBack = useCallback(() => {
    if (activeStep === 0) {
      router.push(getLocalizedUrl('/orders/payment-orders', locale as Locale))
    }
  }, [activeStep, router, locale])

  // ============================================================
  // Render del contenido del step activo
  // ============================================================

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <NewPaymentOrderStep1
            handleNext={handleNext}
            handleBack={handleBack}
            company={company}
            setCompany={setCompany}
          />
        )
      case 1:
        return (
          <NewPaymentOrderStep2
            handleNext={handleNext}
            handlePrev={handlePrev}
            company={company}
          />
        )
      default:
        return null
    }
  }

  // ============================================================
  // Render
  // ============================================================

  return (
    <div className='flex flex-1 justify-center items-center bs-full bg-backgroundPaper'>
      <StepperWrapper className='p-6 sm:p-8 mbs-11 sm:mbs-14 lg:mbs-0' sx={{ width: '100%' }}>
        {/* Stepper header */}
        <Stepper activeStep={activeStep} className='mbe-6 md:mbe-12'>
          {steps.map((step, index) => (
            <Step key={index}>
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

        <Box sx={{ width: '100%' }}>
          {renderStepContent()}
        </Box>
      </StepperWrapper>
    </div>
  )
}
