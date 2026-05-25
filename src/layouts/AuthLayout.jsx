import { Outlet } from 'react-router-dom'
import './AuthLayout.css'

/**
 * AuthLayout Component
 * Layout para páginas de autenticación (login, register) sin navbar ni footer
 */
export function AuthLayout() {
  return (
    <div className="auth-layout">
      <Outlet />
    </div>
  )
}
