import { Routes, Route, Navigate } from 'react-router-dom'
import { TrainingHome } from '../pages/TrainingHome'
import { TrainingReference } from '../pages/TrainingReference'
import { TrainingRecord } from '../pages/TrainingRecord'
import { TrainingSearch } from '../pages/TrainingSearch'
import { Login } from '../pages/Login'
import { Layout } from '../components/Layout'
import { RequireAuth } from '../features/auth/RequireAuth'

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/training-home" replace />} />
    <Route path="/login" element={<Login />} />
    <Route element={<RequireAuth />}>
      <Route element={<Layout />}>
        <Route path="/training-home" element={<TrainingHome />} />
        <Route path="/training-reference" element={<TrainingReference />} />
        <Route path="/training-record" element={<TrainingRecord />} />
        <Route path="/training-search" element={<TrainingSearch />} />
      </Route>
      <Route path="*" element={<Navigate to="/training-home" replace />} />
    </Route>
  </Routes>
)

export default AppRoutes