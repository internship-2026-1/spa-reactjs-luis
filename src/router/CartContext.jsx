import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { getCartItemCount } from '../services/CartService'

const CartContext = createContext(null)

/**
 * CartProvider - Proveedor de contexto del carrito
 * Maneja el estado reactivo del carrito y permite escuchar cambios
 */
export function CartProvider({ children }) {
  const [itemCount, setItemCount] = useState(() => getCartItemCount())

  // Escuchar cambios en localStorage del carrito
  useEffect(() => {
    const handleStorageChange = () => {
      setItemCount(getCartItemCount())
    }

    // Escuchar cambios en esta ventana
    window.addEventListener('storage', handleStorageChange)

    // Escuchar cambios locales
    const originalSetItem = localStorage.setItem
    localStorage.setItem = function (key, value) {
      originalSetItem.call(this, key, value)
      if (key === 'cart_items') {
        setItemCount(getCartItemCount())
      }
    }

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      localStorage.setItem = originalSetItem
    }
  }, [])

  const updateCartCount = useCallback(() => {
    setItemCount(getCartItemCount())
  }, [])

  return (
    <CartContext.Provider value={{ itemCount, updateCartCount }}>
      {children}
    </CartContext.Provider>
  )
}

/**
 * Hook para acceder al contexto del carrito
 * @returns {Object} Contexto del carrito { itemCount, updateCartCount }
 * @throws {Error} Si se usa fuera de un CartProvider
 */
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error('useCart debe usarse dentro de CartProvider')
  }
  return ctx
}
