'use client'

// Next Imports
import Link from 'next/link'

// Third-party Imports
import classnames from 'classnames'

// Config Imports
import { brand } from '@configs/brand'

// Util Imports
import { verticalLayoutClasses } from '@layouts/utils/layoutClasses'

const FooterContent = () => {
  return (
    <div
      className={classnames(verticalLayoutClasses.footerContent, 'flex items-center justify-between flex-wrap gap-4')}
    >
      <p style={{ marginLeft: 'auto', marginRight: 'auto' }}>
        <span className='text-textSecondary'>{`© ${brand.appName} ${new Date().getFullYear()}`}</span>
        {brand.companyName && (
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
