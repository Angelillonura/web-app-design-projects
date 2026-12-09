// MUI Imports
import Button from '@mui/material/Button'

import { Toaster } from 'sileo'

// Type Imports
import type { Locale } from '@configs/i18n'
import type { ChildrenType } from '@core/types'


// Layout Imports
import HorizontalLayout from '@layouts/HorizontalLayout'
import LayoutWrapper from '@layouts/LayoutWrapper'
import VerticalLayout from '@layouts/VerticalLayout'

// Component Imports
import AuthGuard from '@/hocs/AuthGuard'
import Providers from '@components/Providers'
import HorizontalFooter from '@components/layout/horizontal/Footer'
import Header from '@components/layout/horizontal/Header'
import VerticalFooter from '@components/layout/vertical/Footer'
import Navbar from '@components/layout/vertical/Navbar'
import Navigation from '@components/layout/vertical/Navigation'

// import Customizer from '@core/components/customizer'

import ScrollToTop from '@core/components/scroll-to-top'



// Config Imports
import { i18n } from '@configs/i18n'

// Util Imports
import { getDictionary } from '@/utils/getDictionary'
import { getSystemMode } from '@core/utils/serverHelpers'
import { AuthProvider } from '@/contexts/AuthContext'

const Layout = async (props: ChildrenType & { params: Promise<{ lang: string }> }) => {
  const params = await props.params

  const { children } = props

  // Type guard to ensure lang is a valid Locale
  const lang: Locale = i18n.locales.includes(params.lang as Locale) ? (params.lang as Locale) : i18n.defaultLocale

  // Vars
  const direction = i18n.langDirection[lang]
  const dictionary = await getDictionary(lang)
  const systemMode = await getSystemMode()

  return (
    <Providers direction={direction}>
      <AuthGuard locale={lang}>
        <AuthProvider>
          <LayoutWrapper
            systemMode={systemMode}
            verticalLayout={
              <VerticalLayout
                navigation={<Navigation dictionary={dictionary} mode={'light'} />}
                navbar={<Navbar />}
                footer={<VerticalFooter />}
              >
                {children}
              </VerticalLayout>
            }
            horizontalLayout={
              <HorizontalLayout header={<Header dictionary={dictionary} />} footer={<HorizontalFooter />}>
                {children}
              </HorizontalLayout>
            }
          />
        </AuthProvider>
        <ScrollToTop className='mui-fixed'>
          <Button
            variant='contained'
            className='is-10 bs-10 rounded-full p-0 min-is-0 flex items-center justify-center'
          >
            <i className='tabler-arrow-up' />
          </Button>
        </ScrollToTop>
        <Toaster
          position='top-right'
          options={{ fill: '#64748b' }}
        />      {

          /*

          <Customizer dir={direction} />
           */
        }

      </AuthGuard>
    </Providers>
  )
}

export default Layout
