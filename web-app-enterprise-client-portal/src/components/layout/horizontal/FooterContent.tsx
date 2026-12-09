'use client'

// Next Imports
import Link from 'next/link'

// Third-party Imports
import classnames from 'classnames'

// Config Imports
import { brand } from '@configs/brand'

// Hook Imports
import useHorizontalNav from '@menu/hooks/useHorizontalNav'

// Util Imports
import { horizontalLayoutClasses } from '@layouts/utils/layoutClasses'

const FooterContent = () => {
  // Hooks
  const { isBreakpointReached } = useHorizontalNav()

  return (
    <div
      className={classnames(horizontalLayoutClasses.footerContent, 'flex items-center justify-between flex-wrap gap-4')}
    >
      <p>
        <span className='text-textSecondary'>{`© ${brand.appName} ${new Date().getFullYear()}`}</span>
        {!isBreakpointReached && brand.companyName && (
          <span className='text-textSecondary'>
            {', un producto de '}
            {brand.companyUrl ? (
              <Link href={brand.companyUrl} className='text-primary'>
                {brand.companyName}
              </Link>
            ) : (
              brand.companyName
            )}
          </span>
        )}
      </p>
    </div>
  )
}

export default FooterContent
