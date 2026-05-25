import { Outlet } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import './EmpresaLayout.css'

/**
 * EmpresaLayout Component
 * Layout específico para el dashboard de empresa
 * Incluye Navbar y footer
 */
export function EmpresaLayout() {
  return (
    <div className="empresa-layout">
      <Navbar />
      <main role="main" className="empresa-layout__content">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
