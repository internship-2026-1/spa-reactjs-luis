import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Button, Text } from 'lib-components-react'
import { useAuth } from '../../../../router/AuthContext'
import {
  getCartItems,
  getCartTotal,
  clearCart as clearCartLocal,
} from '../../../../services/CartService'
import { clearCart as clearCartAction } from '../../../../store/slices/cartSlice'
import {
  createOrder,
  createTransaction,
  selectCheckoutLoading,
  selectCheckoutError,
  selectPendingOrderId,
  resetCheckout,
} from '../../../../store/slices/checkoutSlice'
import { fetchHomeProducts } from '../../../../store/slices/homeSlice'
import '../checkout.css'

const SHIPPING_OPTIONS = [
  { key: 'standard', label: 'Estándar', description: '3-5 días hábiles', cost: 0 },
  { key: 'express', label: 'Express', description: '1-2 días hábiles', cost: 12 },
]

function formatCurrency(amount) {
  return `Q${amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`
}

export function Checkout() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const loading = useSelector(selectCheckoutLoading)
  const error = useSelector(selectCheckoutError)
  const pendingOrderId = useSelector(selectPendingOrderId)

  const [step, setStep] = useState(1)
  const [shipping, setShipping] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    method: 'standard',
  })
  const [payment, setPayment] = useState({
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  })

  const items = getCartItems()
  const subtotal = getCartTotal()
  const shippingCost = SHIPPING_OPTIONS.find((option) => option.key === shipping.method)?.cost || 0
  const tax = subtotal * 0.16
  const total = subtotal + shippingCost + tax

  useEffect(() => {
    return () => {
      dispatch(resetCheckout())
    }
  }, [dispatch])

  const { user } = useAuth()

  const handleNext = async () => {
    if (step === 1) {
      // Validar que haya items en el carrito
      if (items.length === 0) {
        alert('El carrito está vacío')
        navigate('/cart')
        return
      }

      // Crear la orden
      try {
        await dispatch(createOrder({ cartItems: items, customerId: user?.id })).unwrap()
        setStep(2)
      } catch (err) {
        alert(`Error al crear la orden: ${err}`)
      }
    }
  }

  const handlePay = async () => {
    if (!pendingOrderId) {
      alert('No hay una orden pendiente')
      return
    }

    try {
      // Generar referencia de pago única
      const paymentReference = `PAY-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`
      
      // Crear transacción (esto sincronizará con Odoo automáticamente)
      await dispatch(createTransaction({
        orderId: pendingOrderId,
        paymentReference
      })).unwrap()

      // Refrescar productos en el home para mostrar el stock actualizado
      dispatch(fetchHomeProducts())

      // Limpiar carrito (localStorage) y limpiar estado de Redux para actualizar el contador
      clearCartLocal()
      dispatch(clearCartAction())
      navigate('/checkout/success')
    } catch (err) {
      alert(`Error al procesar el pago: ${err}`)
    }
  }

  return (
    <div className="checkout-page">
      <div className="checkout-page__header">
        <Text variant="HeadlineLarge">Proceso de pago</Text>
        <p>Completa tus datos para finalizar la compra.</p>
      </div>

      {error && (
        <div style={{
          padding: '1rem',
          background: '#fee2e2',
          color: '#dc2626',
          borderRadius: '8px',
          marginBottom: '1rem'
        }}>
          {error}
        </div>
      )}

      <div className="checkout-page__body">
        <section className="checkout-page__panel">
          <div className="checkout-page__steps">
            <span className={step === 1 ? 'checkout-page__step checkout-page__step--active' : 'checkout-page__step'}>1. Envío</span>
            <span className={step === 2 ? 'checkout-page__step checkout-page__step--active' : 'checkout-page__step'}>2. Pago</span>
          </div>

          {step === 1 ? (
            <div className="checkout-form">
              <label>
                Nombre completo
                <input
                  value={shipping.fullName}
                  onChange={(e) => setShipping({ ...shipping, fullName: e.target.value })}
                  required
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  value={shipping.email}
                  onChange={(e) => setShipping({ ...shipping, email: e.target.value })}
                  required
                />
              </label>
              <label>
                Dirección
                <input
                  value={shipping.address}
                  onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                  required
                />
              </label>
              <div className="checkout-form__grid">
                <label>
                  Ciudad
                  <input
                    value={shipping.city}
                    onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                    required
                  />
                </label>
                <label>
                  Estado
                  <input
                    value={shipping.state}
                    onChange={(e) => setShipping({ ...shipping, state: e.target.value })}
                    required
                  />
                </label>
              </div>
              <label>
                Código postal
                <input
                  value={shipping.zip}
                  onChange={(e) => setShipping({ ...shipping, zip: e.target.value })}
                  required
                />
              </label>
              <div className="checkout-shipping-options">
                {SHIPPING_OPTIONS.map((option) => (
                  <button
                    key={option.key}
                    type="button"
                    className={shipping.method === option.key ? 'checkout-shipping-option checkout-shipping-option--active' : 'checkout-shipping-option'}
                    onClick={() => setShipping({ ...shipping, method: option.key })}
                  >
                    <strong>{option.label}</strong>
                    <span>{option.description}</span>
                    <span>{option.cost === 0 ? 'Gratis' : formatCurrency(option.cost)}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="checkout-form">
              <label>
                Nombre en la tarjeta
                <input
                  value={payment.cardName}
                  onChange={(e) => setPayment({ ...payment, cardName: e.target.value })}
                  required
                />
              </label>
              <label>
                Número de tarjeta
                <input
                  value={payment.cardNumber}
                  onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value })}
                  placeholder="1234 5678 9012 3456"
                  required
                />
              </label>
              <div className="checkout-form__grid">
                <label>
                  Expiración
                  <input
                    value={payment.expiry}
                    onChange={(e) => setPayment({ ...payment, expiry: e.target.value })}
                    placeholder="MM/AA"
                    required
                  />
                </label>
                <label>
                  CVV
                  <input
                    value={payment.cvv}
                    onChange={(e) => setPayment({ ...payment, cvv: e.target.value })}
                    placeholder="123"
                    maxLength="3"
                    required
                  />
                </label>
              </div>
            </div>
          )}

          <div className="checkout-page__actions">
            {step === 2 ? (
              <button className="checkout-page__link" type="button" onClick={() => setStep(1)} disabled={loading}>
                ← Volver al envío
              </button>
            ) : (
              <Link to="/cart" className="checkout-page__link">
                ← Volver al carrito
              </Link>
            )}
            <Button 
              variant="primary" 
              onClick={step === 1 ? handleNext : handlePay}
              disabled={loading}
            >
              {loading ? 'Procesando...' : (step === 1 ? 'Continuar al pago' : 'Pagar ahora')}
            </Button>
          </div>
        </section>

        <aside className="checkout-page__summary">
          <Text variant="HeadlineMedium">Resumen</Text>
          <div className="checkout-summary__items">
            {items.map((item) => (
              <div key={item.id} className="checkout-summary__item">
                <span>{item.name} x {item.quantity}</span>
                <span>{formatCurrency(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="checkout-summary__row">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="checkout-summary__row">
            <span>Envío</span>
            <span>{shippingCost === 0 ? 'Gratis' : formatCurrency(shippingCost)}</span>
          </div>
          <div className="checkout-summary__row">
            <span>IVA</span>
            <span>{formatCurrency(tax)}</span>
          </div>
          <div className="checkout-summary__total">
            <span>Total</span>
            <strong>{formatCurrency(total)}</strong>
          </div>
          <p className="checkout-page__notice">
            Tu compra será procesada de manera segura y se sincronizará automáticamente con Odoo.
          </p>
          <Button variant="secondary" size="full" onClick={() => navigate('/cart')}>
            Cancelar
          </Button>
        </aside>
      </div>
    </div>
  )
}
