import Image from 'next/image'

import { brand } from '@configs/brand'

export const LogoIcon = () => {
  return (
    <div
      style={{
        width: 30,
        height: 30,
        position: 'relative'
      }}
    >
      <Image src={brand.logo} alt={brand.appName} fill style={{ objectFit: 'contain' }} priority />
    </div>
  )
}
