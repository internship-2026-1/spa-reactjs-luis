import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../router/AuthContext'
import { useCart } from '../../router/CartContext'
import './navbar.css'

function CartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  )
}

function ChevronDownIcon({ className }) {
  return (
    <svg className={className} width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 4l4 4 4-4" />
    </svg>
  )
}

export function Navbar() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const { itemCount } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  // Nombre a mostrar
  const displayName = user?.name || user?.email || 'Usuario'

  // Cerrar el menú al hacer click fuera
  useEffect(() => {
    if (!menuOpen) return
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [menuOpen])

  const handleLogout = () => {
    setMenuOpen(false)
    logout()
    navigate('/login')
  }

  const goTo = (path) => {
    setMenuOpen(false)
    navigate(path)
  }

  // Links de navegación según rol
  const navLinks = []
  
  if (user?.role === 'admin') {
    navLinks.push(
    )
  } else if (user?.role === 'cliente') {
    navLinks.push(
    )
  } else if (user?.role === 'empresa') {
    navLinks.push(
    )
  }

  return (
    <header role="banner" className="navbar">
      {/* Logo */}
      <div className="navbar__brand">
        <Link to="/">TECHSPEC</Link>
      </div>

      {/* Links de navegación */}
      <nav className="navbar__nav">
        <Link to="/dashboard" className="navbar__link">Inicio</Link>
        {navLinks}
      </nav>
      <div className="navbar__actions">
        <Link to="/cart" className="navbar__icon-btn navbar__cart-btn" aria-label="Ver carrito">
          <CartIcon />
          {itemCount > 0 && (
            <span className="navbar__cart-badge">{itemCount}</span>
          )}
        </Link>
        
        {user ? (
          <div className="navbar__user-menu" ref={menuRef}>
            <button
              className="navbar__user-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-haspopup="true"
              aria-expanded={menuOpen}
            >
              <span className="navbar__user-avatar">
                {displayName.charAt(0).toUpperCase()}
              </span>
              <span className="navbar__username">{displayName}</span>
              <ChevronDownIcon className={`navbar__chevron ${menuOpen ? 'navbar__chevron--open' : ''}`} />
            </button>

            {menuOpen && (
              <div className="navbar__dropdown" role="menu">
                <div className="navbar__dropdown-header">
                  <span className="navbar__dropdown-name">{displayName}</span>
                  <span className="navbar__dropdown-email">{user.email}</span>
                  <span className="navbar__dropdown-role">{user?.role?.toUpperCase() || 'USUARIO'}</span>
                </div>
                <div className="navbar__dropdown-divider" />
                {user?.role === 'admin' && (
                  <>
                    <button className="navbar__dropdown-item" role="menuitem" onClick={() => goTo('/dashboard')}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
                        <rect x="9" y="3" width="6" height="4" rx="1" />
                        <line x1="9" y1="12" x2="15" y2="12" />
                        <line x1="9" y1="16" x2="13" y2="16" />
                      </svg>
                      Dashboard
                    </button>
                    <button className="navbar__dropdown-item" role="menuitem" onClick={() => goTo('/productos')}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 7h-9" />
                        <path d="M14 17H5" />
                        <path d="M6 12h13" />
                        <path d="M6 7v13" />
                        <path d="M14 17v-2" />
                      </svg>
                      Productos
                    </button>
                    <button className="navbar__dropdown-item" role="menuitem" onClick={() => goTo('/categorias')}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 7v10" />
                        <path d="M7 7v10" />
                        <path d="M11 7v10" />
                        <path d="M15 7v10" />
                        <path d="M19 7v10" />
                      </svg>
                      Catálogos
                    </button>
                    <button className="navbar__dropdown-item" role="menuitem" onClick={() => goTo('/pedidos')}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
                        <rect x="9" y="3" width="6" height="4" rx="1" />
                        <line x1="9" y1="12" x2="15" y2="12" />
                        <line x1="9" y1="16" x2="13" y2="16" />
                      </svg>
                      Pedidos
                    </button>
                    <button className="navbar__dropdown-item" role="menuitem" onClick={() => goTo('/usuarios')}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 00-3-3.87" />
                        <path d="M16 3.13a4 4 0 010 7.75" />
                      </svg>
                      Usuarios
                    </button>
                    <button className="navbar__dropdown-item" role="menuitem" onClick={() => goTo('/integracion')}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="18" cy="5" r="3" />
                        <circle cx="6" cy="12" r="3" />
                        <circle cx="18" cy="19" r="3" />
                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                      </svg>
                      Integración
                    </button>
                  </>
                )}
                {user?.role === 'cliente' && (
                  <button className="navbar__dropdown-item" role="menuitem" onClick={() => goTo('/orders')}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
                      <rect x="9" y="3" width="6" height="4" rx="1" />
                      <line x1="9" y1="12" x2="15" y2="12" />
                      <line x1="9" y1="16" x2="13" y2="16" />
                    </svg>
                    Mis Pedidos
                  </button>
                )}
                <button className="navbar__dropdown-item" role="menuitem" onClick={() => goTo('/settings')}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  Actualizar Perfil
                </button>
                <div className="navbar__dropdown-divider" />
                <button className="navbar__dropdown-item navbar__dropdown-item--danger" role="menuitem" onClick={handleLogout}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                  Cerrar sesión
                </button>
              </div>
            )}
          </div>
        ) : (
          <button className="navbar__login-btn" onClick={() => navigate('/login')}>
            Iniciar sesión
          </button>
        )}
      </div>
    </header>
  )
}
