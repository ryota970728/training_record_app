import {
  useEffect,
  useCallback,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../../lib/supabase'
import { AuthContext, type AuthContextValue } from './AuthContext'

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [session, setSession] = useState<Session | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const signOut = useCallback(async () => {
    const { error: signOutError } = await supabase.auth.signOut()
    return { error: signOutError }
  }, [])

  useEffect(() => {
    let isMounted = true
    let authStateChanged = false

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      authStateChanged = true
      setSession(nextSession)
      setError(null)
      setIsLoading(false)
    })

    void supabase.auth.getSession().then(
      ({ data: { session: initialSession }, error: sessionError }) => {
        if (!isMounted || authStateChanged) return

        if (sessionError) {
          setSession(null)
          setError(sessionError)
        } else {
          setSession(initialSession)
          setError(null)
        }
        setIsLoading(false)
      },
      (reason: unknown) => {
        if (!isMounted || authStateChanged) return

        setSession(null)
        setError(
          reason instanceof Error
            ? reason
            : new Error('Failed to restore the Supabase session.', { cause: reason }),
        )
        setIsLoading(false)
      },
    )

    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user: session?.user ?? null,
      isLoading,
      error,
      signOut,
    }),
    [session, isLoading, error, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
