'use client'


import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState
} from 'react'

import { aboutMe } from '@/services/profile'
import type { AuthUser } from '@/interfaces/profile/AuthUser'




interface AuthContextProps {
  user: AuthUser | null
  authority: string | null
  fetchUserIfNeeded: () => Promise<void>
}

const AuthContext = createContext<AuthContextProps | undefined>(
  undefined
)

export const AuthProvider = ({
  children
}: {
  children: React.ReactNode
}) => {
  const [user, setUser] = useState<AuthUser | null>(null)

  const fetchUserIfNeeded = useCallback(async () => {
    if (user) return

    try {
      const me = await aboutMe()


      if (me) {
        setUser({
          username: me.username,
          firstName: me.firstName,
          lastName: me.lastName,
          authority: me.authority
        })
      }
    } catch (error) {
      console.error('Error obteniendo usuario', error)
      setUser(null)
    }
  }, [user])

  useEffect(() => {
    fetchUserIfNeeded()
  }, [fetchUserIfNeeded])

  return (
    <AuthContext.Provider
      value={{
        user,
        authority: user?.authority ?? null,
        fetchUserIfNeeded
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}


export const useAuth = () => {

  const ctx = useContext(AuthContext)

  if (!ctx) {
    throw new Error(
      'useAuth debe usarse dentro de AuthProvider'
    )
  }

  return ctx
}
