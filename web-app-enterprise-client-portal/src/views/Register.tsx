'use client'

// React Imports
import { useState } from 'react'

// Next Imports
import Link from 'next/link'
import { useParams } from 'next/navigation'

// MUI Imports
import { useTheme } from '@mui/material/styles'

// Third-party Imports
import { Step, StepLabel, Stepper, Typography, useMediaQuery } from '@mui/material'
import classnames from 'classnames'

// Type Imports
import type { Locale } from '@configs/i18n'

// Component Imports
import Logo from '@components/layout/shared/Logo'

// Hook Imports
import { useSettings } from '@core/hooks/useSettings'

// Util Imports
import CustomAvatar from '@/@core/components/mui/Avatar'
import StepperWrapper from '@/@core/styles/stepper'
import DirectionalIcon from '@/components/DirectionalIcon'
import { RegisterStep1 } from '@/components/register/RegisterStep1'
import { RegisterStep2 } from '@/components/register/RegisterStep2'
import { getLocalizedUrl } from '@/utils/i18n'



const steps = [
  {
    title: 'Registro',
    icon: 'tabler-file-analytics',
    subtitle: 'Credenciales'
  },
  {
    title: 'Personal',
    icon: 'tabler-user',
    subtitle: 'Información personal'
  }
]

const getStepContent = (
  step: number,
  handleNext: () => void,
  handlePrev: () => void,
  setEmail: (event: string) => void,
  setPassword: (event: string) => void,
  email: string,
  password: string
) => {
  switch (step) {
    case 0:
      return <RegisterStep1 handleNext={handleNext} setEmail={setEmail} setPassword={setPassword} />
    case 1:
      return <RegisterStep2 handlePrev={handlePrev} email={email} password={password} />

    default:
      return null
  }
}


const Register = ({ }) => {
  // States


  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [activeStep, setActiveStep] = useState<number>(0)

  // Hooks
  const { lang: locale } = useParams()
  const { settings } = useSettings()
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




  return (
    <div className='flex bs-full justify-center items-center'>
      <div
        className={classnames(
          'hidden lg:flex items-center justify-center relative',
          {
            'border-ie': settings.skin === 'bordered'
          }
        )}
        style={{
          backgroundImage:
            'url("/images/illustrations/auth/v2-register-light.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          width: '40%',
          minHeight: '100vh'
        }}
      />
      <div className='flex flex-1 justify-center items-center min-h-screen bg-backgroundPaper p-6 sm:p-10'>

        <Link
          href={getLocalizedUrl('/login', locale as Locale)}
          className='absolute top-4 left-4 sm:top-8 sm:left-8'
        >
          <Logo />
        </Link>
        <StepperWrapper className='p-6 sm:p-8 max-is-[46.25rem] mbs-11 sm:mbs-14 lg:mbs-0'>
          <Stepper
            orientation={isSmallScreen ? 'vertical' : 'horizontal'}
            connector={
              !isSmallScreen ? (
                <DirectionalIcon
                  ltrIconClass='tabler-chevron-right'
                  rtlIconClass='tabler-chevron-left'
                  className='text-xl'
                />
              ) : null
            }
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
          {getStepContent(activeStep, handleNext, handlePrev, setEmail, setPassword, email, password)}
        </StepperWrapper>
      </div>
    </div>
  )
}

export default Register
