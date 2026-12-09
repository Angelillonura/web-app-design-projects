'use client'

import { useEffect } from 'react'

import { useRouter, useParams } from 'next/navigation'

import { getLocalizedUrl } from '@/utils/i18n'
import type { Locale } from '@/configs/i18n'


const AddCompanyPage = () => {
  const router = useRouter()
  const { lang: locale } = useParams()

  useEffect(() => {
    router.push(getLocalizedUrl('/companies/list', locale as Locale))
  }, [router, locale])

  return null
}

export default AddCompanyPage
