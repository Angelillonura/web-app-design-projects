import CredentialsProvider from 'next-auth/providers/credentials'
import type { AuthOptions } from 'next-auth'
import { jwtDecode } from 'jwt-decode'

import { env } from '@/config/env'

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials) return null

        const body = new URLSearchParams({
          grant_type: 'password',
          username: credentials.email,
          password: credentials.password
        })

        console.log(env.AUTH_URL);


        const res = await fetch(`${env.AUTH_URL}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: `Basic ${env.APP_SECRET}`
          },
          body: body.toString(),
          cache: 'no-store'
        })

        if (!res.ok) return null

        const data = await res.json()

        const decoded: any = jwtDecode(data.access_token)

        console.log('decoded', decoded.authorities)

        if (decoded && decoded.authorities) {
          //console.log('no permitir acceso a este usuario')

          return null
        }

        //localStorage.setItem('token', data.access_token)

        return {
          id: data.id,
          name: data.name,
          email: data.email,
          accessToken: data.access_token
        }
      }
    })
  ],

  session: {
    strategy: 'jwt' as const
  },

  pages: {
    signIn: '/es/login'
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.user = user
      }

      return token
    },
    async session({ session, token }) {
      session.user = token.user as any

      return session
    }
  }
} satisfies AuthOptions
