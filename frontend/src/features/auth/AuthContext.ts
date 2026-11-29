import { createContext } from 'react'
import type { AuthError, Session, User } from '@supabase/supabase-js'

export type AuthContextValue = {
  session: Session | null
  user: User | null
  isLoading: boolean
  error: Error | null
  signOut: () => Promise<{ error: AuthError | null }>
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)
