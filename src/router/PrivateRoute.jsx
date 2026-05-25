import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'

/**
 * PrivateRoute - Componente que protege rutas privadas
 * Solo permite acceso si el usuario está autenticado
 * Si no está autenticado, redirige a /login
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Componente a renderizar si está autenticado
 * @returns {React.ReactNode} El componente protegido o redirección a login
 */
export function PrivateRoute({ children }) {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    )
  }

  return children
}
