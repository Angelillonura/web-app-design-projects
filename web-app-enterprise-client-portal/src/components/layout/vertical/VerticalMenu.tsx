'use client'

// Next Imports
import { useParams, useRouter } from 'next/navigation'

import Image from 'next/image'

// MUI Imports
import { useTheme } from '@mui/material/styles'


// Third-party Imports
import PerfectScrollbar from 'react-perfect-scrollbar'
import { signOut } from 'next-auth/react'

import { Typography } from '@mui/material'

// Type Imports
import type { getDictionary } from '@/utils/getDictionary'



import type { VerticalMenuContextProps } from '@menu/components/vertical-menu/Menu'

// Component Imports
import {Menu, MenuItem, SubMenu} from '@menu/vertical-menu'

//import { useSettings } from '@core/hooks/useSettings'

//import CustomChip from '@core/components/mui/Chip'

// import { GenerateVerticalMenu } from '@components/GenerateMenu'

// Hook Imports
import useVerticalNav from '@menu/hooks/useVerticalNav'


// Styled Component Imports
import StyledVerticalNavExpandIcon from '@menu/styles/vertical/StyledVerticalNavExpandIcon'

// Style Imports
import menuItemStyles from '@core/styles/vertical/menuItemStyles'
import menuSectionStyles from '@core/styles/vertical/menuSectionStyles'

import { getLocalizedUrl } from '@/utils/i18n'
import { type Locale } from '@/configs/i18n'

import { useAuth } from '@/contexts/AuthContext'
import { useSettings } from '@/@core/hooks/useSettings'





// Menu Data Imports
// import menuData from '@/data/navigation/verticalMenuData'

type RenderExpandIconProps = {
  open?: boolean
  transitionDuration?: VerticalMenuContextProps['transitionDuration']
}

type Props = {
  dictionary: Awaited<ReturnType<typeof getDictionary>>
  scrollMenu: (container: any, isPerfectScrollbar: boolean) => void
}

const RenderExpandIcon = ({ open, transitionDuration }: RenderExpandIconProps) => (
  <StyledVerticalNavExpandIcon open={open} transitionDuration={transitionDuration}>
    <i className='tabler-chevron-right' />
  </StyledVerticalNavExpandIcon>
)

const VerticalMenu = ({ dictionary, scrollMenu }: Props) => {
  // Hooks
  const theme = useTheme()
  const verticalNavOptions = useVerticalNav()
  const params = useParams()
  const { user } = useAuth()

  const { settings } = useSettings()
  const router = useRouter()

  // Vars
  const { isBreakpointReached, transitionDuration } = verticalNavOptions
  const { lang: locale } = params as { lang: string }

  const ScrollWrapper = isBreakpointReached ? 'div' : PerfectScrollbar


  const handleUserLogout = async () => {
    try {
      // Sign out from the app
      document.cookie = `session=; path=/; max-age=0`;
      await signOut({ redirect: false })

      // Redirect to login page
      router.push(getLocalizedUrl('/login', locale as Locale))
    } catch (error) {
      console.error(error)

      // Show above error in a toast like following
      // toastService.error((err as Error).message)
    }
  }


  return (
    // eslint-disable-next-line lines-around-comment
    /* Custom scrollbar instead of browser scroll, remove if you want browser scroll only */
    <ScrollWrapper
      {...(isBreakpointReached
        ? {
          className: 'bs-full overflow-y-auto overflow-x-hidden',
          onScroll: container => scrollMenu(container, false)
        }
        : {
          options: { wheelPropagation: false, suppressScrollX: true },
          onScrollY: container => scrollMenu(container, true)
        })}
    >
      {/* Incase you also want to scroll NavHeader to scroll with Vertical Menu, remove NavHeader from above and paste it below this comment */}
      {/* Vertical Menu */}

      {/* USUARIO */}
      {
        settings.layout === 'vertical' && (
          <div className="ml-1 mt-3 mb-4">
            <div
              style={{
                width: 70,
                height: 70,
                position: 'relative', //
                marginLeft: 'auto',
                marginRight: 'auto',
                borderRadius: '50%',
                overflow: 'hidden'
              }}
            >
              <Image
                src="/images/brand/client-avatar.png"
                alt="Cliente"
                fill
                style={{ objectFit: 'contain' }} // 👈 aquí se ajusta
                priority
              />
            </div>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: '1.2rem',
                color: 'black',
                textAlign: 'center',
                marginBottom: '0px'
              }}
            >
              {user?.firstName} {user?.lastName}
            </Typography>
            <Typography sx={{ textAlign: 'center', fontSize: '14px', marginTop: '-5px' }}>{user?.username}</Typography>
          </div>
        )
      }

      <Menu
        popoutMenuOffset={{ mainAxis: 23 }}
        menuItemStyles={menuItemStyles(verticalNavOptions, theme)}
        renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
        renderExpandedMenuItemIcon={{ icon: <i className='tabler-circle text-xs' /> }}
        menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}>

        {/* mi perfil */}
        <MenuItem href={`/${locale}/profile`} icon={<i className='tabler-user-scan' />}>
          {dictionary['navigation'].profile}
        </MenuItem>

        {/* mis compañias */}
        <MenuItem href={`/${locale}/companies/list`} icon={<i className='tabler-building-factory-2' />}>
          {dictionary['navigation'].companies}
        </MenuItem>

        {/* mis productos */}
        <MenuItem href={`/${locale}/products/list`} icon={<i className='tabler-package' />}>
          {dictionary['navigation'].products}
        </MenuItem>

        {/* Órdenes de trabajo (Shipments) */}
        <SubMenu label={dictionary['navigation'].shipments} icon={<i className='tabler-truck-delivery' />}>
          <MenuItem href={`/${locale}/shipments/new`}>{dictionary['navigation'].newShipment}</MenuItem>
          <MenuItem href={`/${locale}/shipments/board`}>{dictionary['navigation'].shipmentBoard}</MenuItem>
        </SubMenu>


        {/* Órdenes de pago */}
        <SubMenu label={dictionary['navigation'].orders} icon={<i className='tabler-cash' />}>
          <MenuItem href={`/${locale}/orders/new-payment`}>{dictionary['navigation'].workOrders}</MenuItem>
          <MenuItem href={`/${locale}/orders/payment-orders`}>{dictionary['navigation'].paymentOrders}</MenuItem>
        </SubMenu>


        <MenuItem icon={<i className='tabler-logout' />} onClick={handleUserLogout}>
          Cerrar sesión
        </MenuItem>


      </Menu>




      {/* <Menu
        popoutMenuOffset={{ mainAxis: 23 }}
        menuItemStyles={menuItemStyles(verticalNavOptions, theme)}
        renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
        renderExpandedMenuItemIcon={{ icon: <i className='tabler-circle text-xs' /> }}
        menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}
      >
        <GenerateVerticalMenu menuData={menuData(dictionary)} />
      </Menu> */}
    </ScrollWrapper>
  )
}

export default VerticalMenu
