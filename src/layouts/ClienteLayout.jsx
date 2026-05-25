import { Outlet } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import './ClienteLayout.css'

/**
 * ClienteLayout Component
 * Layout específico para el dashboard de cliente
 * Incluye Navbar con solo "Mis Pedidos" y footer
 */
export function ClienteLayout() {
  return (
    <div className="cliente-layout">
      <Navbar />
      <main role="main" className="cliente-layout__content">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
