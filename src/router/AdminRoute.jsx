import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../router/AuthContext'
import { selectRoleRedirect } from '../../common/utils/selectRoleRedirect'

/**
 * AdminRoute Component
 * Protege rutas que requieren autenticación Y rol de administrador
 */
export function AdminRoute({ children }) {
  const { user, isAuthenticated } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (user?.role === 'admin') {
    return children
  }

  // Si tiene otro rol válido, redirigir a su dashboard
  if (user?.role === 'cliente' || user?.role === 'empresa') {
    return <Navigate to={selectRoleRedirect(user.role)} replace />
  }

  // Si no tiene rol válido, redirigir a login
  return <Navigate to="/login" replace />
}
