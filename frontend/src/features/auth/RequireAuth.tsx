import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from './useAuth'

export const RequireAuth = () => {
  const { session, isLoading } = useAuth()

  if (isLoading) {
    return (
      <main aria-busy="true">
        <p role="status">ログイン状態を確認しています...</p>
      </main>
    )
  }

  if (!session) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}
