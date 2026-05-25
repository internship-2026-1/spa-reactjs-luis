import { getCartItemCount } from '../services/CartService'

/**
 * CartRoute - Ruta protegida que valida si hay productos en el carrito
 * Permite acceder solo si hay al menos 1 producto
 * @param {Object} props
 * @param {React.ReactNode} props.children - Componente a renderizar
 */
export function CartRoute({ children }) {
  const itemCount = getCartItemCount()

  // Si no hay productos, mostrar mensaje
  if (itemCount === 0) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '400px',
          textAlign: 'center',
          padding: '2rem',
        }}
      >
        <div style={{ maxWidth: '400px' }}>
          <svg
            style={{
              width: '80px',
              height: '80px',
              color: '#d1d5db',
              marginBottom: '1rem',
              display: 'block',
              margin: '0 auto 1rem',
            }}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#111827', margin: '0 0 0.5rem' }}>
            Tu carrito está vacío
          </h2>
          <p style={{ fontSize: '1rem', color: '#6b7280', margin: '0 0 1.5rem', lineHeight: '1.6' }}>
            Agregue productos para acceder al carrito
          </p>
          <a
            href="/home"
            style={{
              display: 'inline-block',
              backgroundColor: '#0056c3',
              color: '#fff',
              padding: '0.75rem 1.5rem',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '0.95rem',
              transition: 'background 0.3s ease',
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = '#003d99')}
            onMouseLeave={(e) => (e.target.style.backgroundColor = '#0056c3')}
          >
            Ver catálogo
          </a>
        </div>
      </div>
    )
  }

  return children
}
