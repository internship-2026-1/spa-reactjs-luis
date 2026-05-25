import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { Button, Text } from 'lib-components-react'
import { fetchHomeProducts } from '../../../../store/slices/homeSlice'
import { clearCart as clearCartAction } from '../../../../store/slices/cartSlice'
import { clearCart as clearCartLocal } from '../../../../services/CartService'
import '../success.css'

export function CheckoutSuccess() {
  const dispatch = useDispatch()

  useEffect(() => {
    try {
      clearCartLocal()
    } catch (e) {
      // ignore
    }
    dispatch(clearCartAction())
    dispatch(fetchHomeProducts())
  }, [dispatch])

  return (
    <div className="success-page">
      <div className="success-page__content">
        <div className="success-page__icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="success-page__check"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 12.75l6 6 9-13.5"
            />
          </svg>
        </div>
        
        <Text variant="HeadlineLarge">¡Compra exitosa!</Text>
        
        <p className="success-page__message">
          Tu pedido ha sido procesado correctamente. Recibirás un correo de confirmación con los detalles de tu compra.
        </p>
        
        <div className="success-page__actions">
          <Button
            variant="primary"
            onClick={() => {
              try { clearCartLocal() } catch (e) {}
              dispatch(clearCartAction())
              dispatch(fetchHomeProducts())
              // Navegación completa + recarga
              window.location.href = '/home'
            }}
          >
            Volver al inicio
          </Button>
          <Link to="/orders">
            <Button variant="secondary">Ver mis pedidos</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
