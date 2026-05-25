import { Outlet } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import './PublicLayout.css'

/**
 * PublicLayout Component
 * Layout para páginas públicas (home, login, register) con navbar y footer
 * No requiere autenticación
 */
export function PublicLayout() {
  return (
    <div className="public-layout">
      <Navbar />
      <main role="main" className="public-layout__content">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
