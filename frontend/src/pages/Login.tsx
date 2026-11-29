import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../features/auth/useAuth'
import { supabase } from '../lib/supabase'
import styles from './style/Login.module.css'

export const Login = () => {
  const { session, isLoading, error: sessionError } = useAuth()
  const navigate = useNavigate()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [loginError, setLoginError] = useState<string | null>(null)

  if (isLoading) {
    return (
      <main className={styles.page} aria-busy="true">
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

      navigate('/training-home', { replace: true })
    } catch {
      console.error('Login request failed.')
      setLoginError('ログインに失敗しました。通信状況を確認して、もう一度お試しください。')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="login-title">
        <h1 id="login-title" className={styles.title}>ログイン</h1>
        <p className={styles.description}>
          メールアドレスまたはログインIDとパスワードでログインしてください。
        </p>

        {sessionError && (
          <p className={styles.error} role="alert">
            ログイン状態を確認できませんでした。ページを再読み込みしてください。
          </p>
        )}
        {loginError && (
          <p className={styles.error} role="alert">
            {loginError}
          </p>
        )}

        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.field}>
            <span>メールアドレス / ログインID</span>
            <input
              type="text"
              name="identifier"
              autoComplete="username"
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
              required
              disabled={isSubmitting}
            />
          </label>

          <label className={styles.field}>
            <span>パスワード</span>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              disabled={isSubmitting}
            />
          </label>

          <button className={styles.submitButton} type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'ログイン中...' : 'ログイン'}
          </button>
        </form>
      </section>
    </main>
  )
}
