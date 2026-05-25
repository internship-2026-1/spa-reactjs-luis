import { Outlet } from 'react-router-dom'
import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import './AdminLayout.css'

/**
 * AdminLayout Component
 * Layout específico para el dashboard de administrador
 * Incluye Navbar y footer
 */
export function AdminLayout() {
  return (
    <div className="admin-layout">
      <Navbar />
      <main role="main" className="admin-layout__content">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
