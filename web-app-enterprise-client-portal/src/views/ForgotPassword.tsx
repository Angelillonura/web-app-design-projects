'use client'

import { useState } from 'react'

// Next Imports
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'

// MUI Imports


// Third-party Imports
import classnames from 'classnames'

// Type Imports
import type { Locale } from '@configs/i18n'

// Component Imports
import Logo from '@components/layout/shared/Logo'

// Hook Imports
import { useSettings } from '@core/hooks/useSettings'

// Util Imports
import { getLocalizedUrl } from '@/utils/i18n'
import { ForgotPasswordStep1 } from '@/components/forgotPassword/ForgotPasswordStep1'
import { ForgotPasswordStep2 } from '@/components/forgotPassword/forgotPasswordStep2'
import { ForgotPasswordStep3 } from '@/components/forgotPassword/forgotPasswordStep3'


const getStepContent = (
  step: number,
  handleNext: () => void,
  handlePrev: () => void,
  setEmail: (event: string) => void,
  setMemberId: (event: string) => void,
  setCode: (event: string) => void,
  email: string,
  memberId: string,
  code: string
) => {
  switch (step) {
    case 0:
      return <ForgotPasswordStep1 handleNext={handleNext} setEmail={setEmail} setMemberId={setMemberId} />
    case 1:
      return <ForgotPasswordStep2 handleNext={handleNext} setCode={setCode} email={email} memberId={memberId} />
    case 2:
      return <ForgotPasswordStep3 handleNext={handleNext} memberId={memberId} code={code} />
    default:
      return null
  }
}




const ForgotPassword = ({ }) => {
  // Vars
  const [email, setEmail] = useState<string>('')
  const [memberId, setMemberId] = useState<string>('')
  const [code, setCode] = useState<string>('')
  const [stepState, setStepState] = useState<number>(0)


  // Hooks
  const { lang: locale } = useParams()
  const { settings } = useSettings()
  const router = useRouter()

  const handleNext = () => {

    if (stepState === 2) {

      router.push('/dashboards/crm')

      router.refresh()

      return
    }

    setStepState(stepState + 1)
  }

  const handlePrev = () => {
    if (stepState !== 0) {
      setStepState(stepState - 1)
    }
  }






  return (
    <div className='flex bs-full justify-center'>
      <div
        className={classnames(
          'flex bs-full items-center justify-center flex-1 min-bs-[100dvh] relative p-6 max-md:hidden',
          {
            'border-ie': settings.skin === 'bordered'
          }
        )}

        style={{
          backgroundImage:
            'url("/images/illustrations/auth/v2-forgot-password-light.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          width: '35%',
          height: '100vh'
        }}
      >


      </div>

      <div className='flex justify-center items-center bs-full bg-backgroundPaper !min-is-full p-6 md:!min-is-[unset] md:p-12 md:is-[480px]'>
        <Link
          href={getLocalizedUrl('/login', locale as Locale)}
          className='absolute block-start-5 sm:block-start-[33px] inline-start-6 sm:inline-start-[38px]'
        >
          <Logo />
        </Link>
        <div className='flex flex-col gap-6 is-full sm:is-auto md:is-full sm:max-is-[400px] md:max-is-[unset] mbs-8 sm:mbs-11 md:mbs-0'>
          <div className='flex flex-col gap-1'>

            {getStepContent(stepState, handleNext, handlePrev, setEmail, setMemberId, setCode, email, memberId, code)}

          </div>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword
