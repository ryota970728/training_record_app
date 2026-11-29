
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../features/auth/useAuth'
import style from './style/Header.module.css'

export const Header = () => {
  const { signOut } = useAuth()
  const navigate = useNavigate()
  const [isSigningOut, setIsSigningOut] = useState(false)
  const [logoutError, setLogoutError] = useState<string | null>(null)

  return (
    <header className={style.headerContainer}>
      <div className={style.headerContent}>
        <div className={style.headerTitle}>トレーニング記録</div>
        <button
          className={style.logoutButton}
          type="button"
          disabled={isSigningOut}
          onClick={async () => {
            setIsSigningOut(true)
            setLogoutError(null)

            try {
              const { error } = await signOut()
              if (error) {
                console.error('Failed to sign out:', error)
                setLogoutError('ログアウトに失敗しました。もう一度お試しください。')
                return
              }

              navigate('/login', { replace: true })
            } catch (error) {
              console.error('Failed to sign out:', error)
              setLogoutError('ログアウトに失敗しました。もう一度お試しください。')
            } finally {
              setIsSigningOut(false)
            }
          }}
        >
          {isSigningOut ? 'ログアウト中...' : 'ログアウト'}
        </button>
      </div>
      {logoutError && (
        <p className={style.logoutError} role="alert">
          {logoutError}
        </p>
      )}
    </header>
  )
}

export default Header