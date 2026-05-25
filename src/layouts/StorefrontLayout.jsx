import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectCartCount } from '../store/slices/cartSlice'
import './StorefrontLayout.css'

function CartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

function StorefrontNavbar() {
  const cartCount = useSelector(selectCartCount)
  const { pathname } = useLocation()
  const isComponentesActive = pathname === '/home' || pathname.startsWith('/product/')

  return (
    <header className="storefront-navbar">
      <Link to="/home" className="storefront-navbar__brand">
        TECHSPEC
      </Link>

      <nav className="storefront-navbar__nav">
        <Link to="/home" className="storefront-navbar__link">
          Sistemas
        </Link>
        <Link
          to="/home"
          className={`storefront-navbar__link${isComponentesActive ? ' storefront-navbar__link--active' : ''}`}
        >
          Componentes
        </Link>
        <Link to="/home" className="storefront-navbar__link">
          Promociones
        </Link>
      </nav>

      <div className="storefront-navbar__actions">
        <Link to="/cart" className="storefront-navbar__icon-btn">
          <CartIcon />
          {cartCount > 0 && <span className="storefront-navbar__badge">{cartCount}</span>}
        </Link>
        <Link to="/login" className="storefront-navbar__icon-btn">
          <UserIcon />
        </Link>
      </div>
    </header>
  )
}

export function StorefrontLayout({ children }) {
  return (
    <div className="storefront-layout">
      <StorefrontNavbar />
      <main className="storefront-layout__content">{children}</main>
    </div>
  )
}
