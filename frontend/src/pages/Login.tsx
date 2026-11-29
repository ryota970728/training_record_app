import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../features/auth/useAuth'
import { supabase } from '../lib/supabase'

const resetViewportScale = () => {
  const viewport = document.querySelector<HTMLMetaElement>('meta[name="viewport"]')
  if (!viewport) return

  const originalContent = viewport.content
  viewport.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0'
  window.setTimeout(() => {
    viewport.content = originalContent
  }, 300)
}

export const Login = () => {
  const { session, isLoading, error: sessionError } = useAuth()
  const navigate = useNavigate()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [loginError, setLoginError] = useState<string | null>(null)

  if (isLoading) {
    return (
      <main className="grid min-h-[100svh] flex-1 place-items-center box-border bg-[var(--bg)] p-6" aria-busy="true">
        <p role="status">ログイン状態を確認しています...</p>
      </main>
    )
  }

  if (session) {
    return <Navigate to="/training-home" replace />
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoginError(null)
    setIsSubmitting(true)

    try {
      const trimmedIdentifier = identifier.trim()

      if (trimmedIdentifier.includes('@')) {
        const { error } = await supabase.auth.signInWithPassword({
          email: trimmedIdentifier,
          password,
        })

        if (error) {
          setLoginError('メールアドレス / ログインIDまたはパスワードが正しくありません。')
          return
        }
      } else {
        const { data, error } = await supabase.functions.invoke<{
          access_token: string
          refresh_token: string
        }>('login_with_id', {
          body: {
            loginId: trimmedIdentifier,
            password,
          },
        })

        if (error) {
          setLoginError(
            'ログインIDまたはパスワードが正しくないか、認証サービスを利用できません。もう一度お試しください。',
          )
          return
        }

        if (
          !data ||
          typeof data.access_token !== 'string' ||
          !data.access_token ||
          typeof data.refresh_token !== 'string' ||
          !data.refresh_token
        ) {
          setLoginError('認証サービスから有効なセッションを取得できませんでした。')
          return
        }

        const { error: sessionError } = await supabase.auth.setSession({
          access_token: data.access_token,
          refresh_token: data.refresh_token,
        })

        if (sessionError) {
          setLoginError('ログインに失敗しました。もう一度お試しください。')
          return
        }
      }

      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur()
      }
      resetViewportScale()
      navigate('/training-home', { replace: true })
    } catch {
      console.error('Login request failed.')
      setLoginError('ログインに失敗しました。通信状況を確認して、もう一度お試しください。')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="grid min-h-[100svh] flex-1 place-items-center box-border bg-[var(--bg)] p-6">
      <section
        className="box-border w-full max-w-[420px] rounded-xl border border-[var(--border)] bg-[var(--bg)] p-8 text-left shadow-[var(--shadow)] max-[480px]:p-6"
        aria-labelledby="login-title"
      >
        <h1 id="login-title" className="m-0 text-center text-2xl tracking-normal">
          ログイン
        </h1>

        <p className="mt-3 text-center text-[var(--text)]">
          メールアドレスまたはログインIDとパスワードでログインしてください。
        </p>

        {sessionError && (
          <p className="mt-4 text-[0.9rem] text-[#b42318]" role="alert">
            ログイン状態を確認できませんでした。ページを再読み込みしてください。
          </p>
        )}

        {loginError && (
          <p className="mt-4 text-[0.9rem] text-[#b42318]" role="alert">
            {loginError}
          </p>
        )}

        <form className="mt-7 grid gap-5" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-[0.9rem] font-semibold text-[var(--text-h)]">
            <span>メールアドレス / ログインID</span>
            <input
              className="box-border w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-[11px] text-[var(--text-h)] [font-family:inherit] [font-size:16px] focus:outline-2 focus:outline-offset-1 focus:outline-[var(--accent-border)]"
              type="text"
              name="identifier"
              autoComplete="username"
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
              required
              disabled={isSubmitting}
            />
          </label>

          <label className="grid gap-2 text-[0.9rem] font-semibold text-[var(--text-h)]">
            <span>パスワード</span>
            <input
              className="box-border w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-[11px] text-[var(--text-h)] [font-family:inherit] [font-size:16px] focus:outline-2 focus:outline-offset-1 focus:outline-[var(--accent-border)]"
              type="password"
              name="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              disabled={isSubmitting}
            />
          </label>

          <button
            className="min-h-11 cursor-pointer rounded-md border-0 bg-[#df5656] text-[0.9rem] font-bold text-white hover:enabled:bg-[#c94747] disabled:cursor-wait disabled:opacity-70"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'ログイン中...' : 'ログイン'}
          </button>
        </form>
      </section>
    </main>
  )
}
