import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  basePath: process.env.BASEPATH,
  redirects: async () => {
    return [
      {
        source: '/',
        destination: '/es/profile',
        permanent: true,
        locale: false
      },
      {
        source: '/:lang(es|en|fr|ar)',
        destination: '/:lang/profile',
        permanent: true,
        locale: false
      },
      {
        source: '/:path((?!es|en|fr|ar|front-pages|images|api|favicon.ico|icon.svg).*)*',
        destination: '/es/:path*',
        permanent: true,
        locale: false
      }
    ]
  }
}

export default nextConfig
