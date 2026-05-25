import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Text } from 'lib-components-react'
import {
  getCartItems,
  removeFromCart,
  updateCartQuantity,
  getCartTotal,
} from '../../../../services/CartService'
import './cart.css'

function formatCurrency(amount) {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount
  return `Q${numAmount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`
}

export function Cart() {
  const navigate = useNavigate()
  const [items, setItems] = useState(() => getCartItems())
  const [subtotal, setSubtotal] = useState(() => getCartTotal())

  // Sincronizar estado del carrito cuando cambia
  useEffect(() => {
    const newItems = getCartItems()
    setItems(newItems)
    setSubtotal(getCartTotal())
  }, [])

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) return
    updateCartQuantity(itemId, newQuantity)
    const updatedItems = getCartItems()
    setItems(updatedItems)
    setSubtotal(getCartTotal())
  }

  const handleRemoveItem = (itemId) => {
    removeFromCart(itemId)
    const updatedItems = getCartItems()
    setItems(updatedItems)
    setSubtotal(getCartTotal())
  }

  const tax = subtotal * 0.16
  const total = subtotal + tax

  return (
    <div className="cart-page">
      <div className="cart-page__container">
        {/* Header */}
        <header className="cart-page__header">
          <div className="cart-page__header-content">
            <Text variant="HeadlineLarge">Tu carrito</Text>
            <p className="cart-page__subtitle">
              {items.length} producto{items.length !== 1 ? 's' : ''}
            </p>
          </div>
          <Link to="/home" className="cart-page__back-link">
            ← Continuar comprando
          </Link>
        </header>

        {/* Empty State */}
        {items.length === 0 ? (
          <div className="cart-page__empty">
            <div className="cart-page__empty-content">
              <svg
                className="cart-page__empty-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <Text variant="HeadlineSmall">Tu carrito está vacío</Text>
              <p className="cart-page__empty-description">
                Explora nuestro catálogo y encuentra los productos que necesitas.
              </p>
              <Button
                variant="primary"
                onClick={() => navigate('/home')}
                className="cart-page__cta-button"
              >
                Ir al catálogo
              </Button>
            </div>
          </div>
        ) : (
          /* Filled Cart */
          <div className="cart-page__content">
            {/* Items Section */}
            <div className="cart-page__main">
              <div className="cart-page__items-header">
                <span className="cart-page__items-count">
                  {items.length} artículo{items.length !== 1 ? 's' : ''} en tu carrito
                </span>
              </div>
              <div className="cart-page__items">
                {items.map((item) => (
                  <article key={item.id} className="cart-page__item">
                    <div className="cart-page__item-image-wrapper">
                      <img src={item.image} alt={item.name} className="cart-page__image" />
                    </div>
                    <div className="cart-page__item-details">
                      <div className="cart-page__item-header">
                        <span className="cart-page__name">{item.name}</span>
                        <button
                          type="button"
                          className="cart-page__remove-btn"
                          onClick={() => handleRemoveItem(item.id)}
                          title="Eliminar del carrito"
                        >
                          ✕
                        </button>
                      </div>
                      <span className="cart-page__price">{formatCurrency(item.price)}</span>
                    </div>
                    <div className="cart-page__quantity-control">
                      <button
                        type="button"
                        className="cart-page__quantity-btn"
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      >
                        −
                      </button>
                      <input
                        className="cart-page__quantity-input"
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => {
                          const newQuantity = Number(e.target.value)
                          if (!isNaN(newQuantity)) {
                            handleQuantityChange(item.id, newQuantity)
                          }
                        }}
                      />
                      <button
                        type="button"
                        className="cart-page__quantity-btn"
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <div className="cart-page__item-total">
                      <span className="cart-page__item-total-label">Subtotal</span>
                      <span className="cart-page__item-total-price">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Summary Section */}
            <aside className="cart-page__summary">
              <h2 className="cart-page__summary-title">Resumen del pedido</h2>
              <div className="cart-page__summary-content">
                <div className="cart-page__summary-row">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="cart-page__summary-row">
                  <span>IVA (16%)</span>
                  <span>{formatCurrency(tax)}</span>
                </div>
                <div className="cart-page__summary-divider" />
                <div className="cart-page__summary-total">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
                <Button
                  variant="primary"
                  size="full"
                  onClick={() => navigate('/checkout')}
                  className="cart-page__checkout-btn"
                >
                  Proceder al pago
                </Button>
                <Button
                  variant="secondary"
                  size="full"
                  onClick={() => navigate('/home')}
                  className="cart-page__continue-shopping-btn"
                >
                  Continuar comprando
                </Button>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  )
}
