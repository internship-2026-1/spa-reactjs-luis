import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'

/**
 * PublicRoute - Ruta pública que permite acceso a usuarios autenticados y no autenticados
 * @param {Object} props
 * @param {React.ReactNode} props.children - Componente a renderizar
 * @param {boolean} props.authOnly - Si es true, redirige usuarios autenticados a /dashboard
 *                                   (usado para rutas como login/register)
 */
export function PublicRoute({ children, authOnly = false }) {
  const { user } = useAuth()
  const location = useLocation()

  // Solo redirigir a usuarios autenticados si la ruta es solo para autenticación
  if (authOnly && user) {
    return <Navigate to="/dashboard" replace state={{ from: location }} />
  }

  return children
}
