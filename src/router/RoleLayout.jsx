import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'
import { AdminLayout } from '../layouts/AdminLayout'
import { ClienteLayout } from '../layouts/ClienteLayout'
import { EmpresaLayout } from '../layouts/EmpresaLayout'

/**
 * RoleLayout Component
 * Selecciona el layout correcto según el rol del usuario
 */
export function RoleLayout({ children }) {
  const { user, isAuthenticated } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/home" replace state={{ from: location }} />
  }

  if (!user?.role) {
    return <Navigate to="/login" replace />
  }

  const layouts = {
    admin: AdminLayout,
    cliente: ClienteLayout,
    empresa: EmpresaLayout,
  }

  const LayoutComponent = layouts[user.role]

  if (!LayoutComponent) {
    return <Navigate to="/login" replace />
  }

  return <LayoutComponent>{children}</LayoutComponent>
}
