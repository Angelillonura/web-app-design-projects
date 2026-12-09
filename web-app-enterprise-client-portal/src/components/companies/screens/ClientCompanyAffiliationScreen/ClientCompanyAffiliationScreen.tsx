'use client'

import React, {useState} from 'react'

import {styled, useTheme} from '@mui/material/styles'

import useMediaQuery from '@mui/material/useMediaQuery'
import { StepLabel, Stepper, Typography } from '@mui/material'
import MuiStep from '@mui/material/Step'
import type { StepProps } from '@mui/material/Step'
import classnames from 'classnames'

import StepperWrapper from '@core/styles/stepper'
import CustomAvatar from '@core/components/mui/Avatar'
import DirectionalIcon from '@components/DirectionalIcon'

import type { RequestCompany, IClientCompanyModal } from '@/interfaces/common/Companies'
import { DefaultRequestCompany } from '@/interfaces/common/Companies'

import { Step1 } from '../../ui/AffiliationSteps/Step1'
import { Step2 } from '../../ui/AffiliationSteps/Step2'

interface ClientCompanyAffiliationScreenProps {
  setrefresh: (event: boolean) => void
  setmodalOptions: (event: IClientCompanyModal) => void
}


const steps = [
  {
    title: 'Código de compañía',
    icon: 'tabler-letter-a',
    subtitle: 'Ingresa el código'
  },
  {
    title: 'Confirmación',
    icon: 'tabler-building-factory-2',
    subtitle: 'Enviar solicitud de afiliación'
  }
]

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

/**
 * ClientCompanyAffiliationScreen - Stepper component for company affiliation process
 * Step 1: Enter and validate company code
 * Step 2: Review company details and confirm affiliation request
 */
export const ClientCompanyAffiliationScreen = ({
  setrefresh,
  setmodalOptions
}: ClientCompanyAffiliationScreenProps) => {
  const [activeStep, setActiveStep] = useState<number>(0)
  const [companyRequest, setCompanyRequest] = useState<RequestCompany>(DefaultRequestCompany)

  const theme = useTheme()
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'))

  const handleNext = () => {
    setActiveStep(activeStep + 1)
  }

  const handlePrev = () => {
    if (activeStep !== 0) {
      setActiveStep(activeStep - 1)
    }
  }

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <Step1
            handleNext={handleNext}
            setCompanyRequest={setCompanyRequest}
          />
        )
      case 1:
        return (
          <Step2
            handlePrev={handlePrev}
            companyRequest={companyRequest}
            setrefresh={setrefresh}
            setmodalOptions={setmodalOptions}
          />
        )
      default:
        return null
    }
  }



  return (
    <div className='flex bs-full justify-between items-center'>
      <div className='flex flex-1 justify-center items-center bs-full bg-backgroundPaper'>
        <StepperWrapper className='p-6 sm:p-8 max-is-[46.25rem] mbs-11 sm:mbs-14 lg:mbs-0'>
          <Stepper
            activeStep={activeStep}
            connector={
              !isSmallScreen ? (
                <DirectionalIcon
                  ltrIconClass='tabler-chevron-right'
                  rtlIconClass='tabler-chevron-left'
                  className='text-xl'
                />
              ) : null
            }
            className='mbe-6 md:mbe-12'
          >
            {steps.map((step, index) => {
              return (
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
              )
            })}
          </Stepper>
          {renderStepContent()}
        </StepperWrapper>
      </div>
    </div>
  )
}
