import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../features/auth/useAuth'

const pageTitles: Record<string, string> = {
  '/training-home': 'ホーム',
  '/training-reference': '記録一覧',
  '/training-record': 'トレーニング記録',
  '/training-search': '検索',
}

export const Header = () => {
  const { signOut } = useAuth()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [isSigningOut, setIsSigningOut] = useState(false)
  const [logoutError, setLogoutError] = useState<string | null>(null)

  return (
    <header className="relative flex min-h-[5vh] flex-col justify-center">
      <div className="mx-auto flex min-h-[5vh] w-full max-w-[1126px] items-center justify-between gap-3 box-border px-4 max-[360px]:px-[10px]">
        <div className="min-w-0 text-left font-bold [overflow-wrap:anywhere]">
          {pageTitles[pathname] ?? 'トレーニング記録'}
        </div>

        <button
          className="flex-none cursor-pointer whitespace-nowrap rounded border border-white/80 bg-transparent px-3 py-[6px] font-[inherit] text-inherit font-bold hover:enabled:bg-white/15 disabled:cursor-wait disabled:opacity-70 max-[360px]:px-2"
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
        <p
          className="absolute top-[calc(100%+4px)] right-[max(16px,calc((100vw-1126px)/2+16px))] z-[1] m-0 box-border max-w-[calc(100vw-32px)] rounded bg-[#8b1e1e] px-3 py-2 text-left text-[0.8rem] text-white shadow-[var(--shadow)]"
          role="alert"
        >
          {logoutError}
        </p>
      )}
    </header>
  )
}

export default Header
