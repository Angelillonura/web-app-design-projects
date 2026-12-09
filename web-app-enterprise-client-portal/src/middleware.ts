import { NextResponse } from 'next/server'

import type { NextRequest } from 'next/server'

import { getToken } from 'next-auth/jwt'

const PUBLIC_ROUTES = [
  '/login',
  '/forgot-password',
  '/register'
]

export async function middleware(req: NextRequest) {
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  })

  const { pathname } = req.nextUrl
  const lang = pathname.split('/')[1]

  console.log(pathname);


  const isPublicRoute = PUBLIC_ROUTES.some(route =>
    pathname.includes(route)
  )

  if (!token && !isPublicRoute) {
    return NextResponse.redirect(new URL(`/${lang}/login`, req.url))
  }

  if (token && pathname.includes('/login')) {
    return NextResponse.redirect(new URL(`/${lang}/profile`, req.url))
  }


  return NextResponse.next()
}

export const config = {
  matcher: ['/:lang(en|es)/:path*'],
}
