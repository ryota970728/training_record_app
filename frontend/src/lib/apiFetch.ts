import { supabase, supabaseAnonKey } from './supabase'

export async function authenticatedFetch(
  input: RequestInfo | URL,
  init: RequestInit = {},
): Promise<Response> {
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession()

  if (error) {
    throw error
  }

  if (!session) {
    throw new Error('A signed-in Supabase session is required to make API requests.')
  }

  const headers = new Headers(input instanceof Request ? input.headers : undefined)
  new Headers(init.headers).forEach((value, name) => headers.set(name, value))
  headers.set('Authorization', `Bearer ${session.access_token}`)
  headers.set('apikey', supabaseAnonKey)

  return fetch(input, {
    ...init,
    headers,
  })
}
