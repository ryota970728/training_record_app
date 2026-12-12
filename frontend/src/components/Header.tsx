import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import closeIcon from '../assets/close.svg'
import menuIcon from '../assets/menu.svg'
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
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSigningOut, setIsSigningOut] = useState(false)
  const [logoutError, setLogoutError] = useState<string | null>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isMenuOpen) return

    closeButtonRef.current?.focus()
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  const handleSignOut = async () => {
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
  }

  return (
    <header className="relative flex min-h-[5vh] flex-col justify-center">
      <div className="mx-auto grid min-h-[5vh] w-full max-w-[1126px] grid-cols-[40px_minmax(0,1fr)_40px] items-center gap-3 box-border px-4 max-[360px]:px-[10px]">
        <div className="col-start-2 min-w-0 text-center font-bold [overflow-wrap:anywhere]">
          {pageTitles[pathname] ?? 'トレーニング記録'}
        </div>

        <button
          ref={menuButtonRef}
          aria-label="メニューを開く"
          aria-controls="header-menu"
          aria-expanded={isMenuOpen}
          className="col-start-3 flex h-10 w-10 cursor-pointer items-center justify-center justify-self-end rounded border-0 bg-transparent p-1 hover:bg-white/15"
          type="button"
          onClick={() => setIsMenuOpen(true)}
        >
          <img src={menuIcon} alt="" aria-hidden="true" className="h-8 w-8 brightness-0 invert" />
        </button>
      </div>

      <section
        id="header-menu"
        aria-label="メニュー"
        aria-hidden={!isMenuOpen}
        aria-modal={isMenuOpen}
        className={`fixed inset-0 z-20 flex items-center justify-center rounded-t-3xl bg-white text-[#2c3e50] transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
          isMenuOpen ? 'translate-y-0' : 'pointer-events-none translate-y-full'
        }`}
        inert={!isMenuOpen}
        role="dialog"
      >
        <button
          ref={closeButtonRef}
          aria-label="メニューを閉じる"
          className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center border-0 bg-transparent p-0"
          type="button"
          onClick={() => {
            setIsMenuOpen(false)
            menuButtonRef.current?.focus()
          }}
        >
          <img src={closeIcon} alt="" aria-hidden="true" className="h-8 w-8" />
        </button>

        <div className="flex flex-col items-center gap-4 px-4">
          <button
            className="cursor-pointer rounded border-0 bg-[#df5656] px-8 py-3 font-[inherit] font-bold text-white disabled:cursor-wait disabled:opacity-70"
            type="button"
            disabled={isSigningOut}
            onClick={handleSignOut}
          >
            {isSigningOut ? 'ログアウト中...' : 'ログアウト'}
          </button>
          {logoutError && (
            <p className="max-w-[calc(100vw-32px)] rounded bg-[#8b1e1e] px-3 py-2 text-left text-[0.8rem] text-white shadow-[var(--shadow)]" role="alert">
              {logoutError}
            </p>
          )}
        </div>
      </section>
    </header>
  )
}

export default Header
