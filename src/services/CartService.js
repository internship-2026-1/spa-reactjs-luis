/**
 * CartService
 * Servicio para gestionar el carrito de compras
 */
const CART_STORAGE_KEY = 'cart_items'

/**
 * Normalizar producto para el carrito
 * @param {Object} product - Producto a normalizar
 * @returns {Object} Producto normalizado
 */
function normalizeProduct(product) {
  // Si el producto ya tiene el formato correcto, retornarlo
  if (product.sku && product.price !== undefined) {
    return product
  }

  // Normalizar producto del home/backend
  return {
    id: product.id,
    sku: product.raw?.sku || product.sku || '',
    name: product.title || product.name || 'Producto',
    price: parseFloat(String(product.price || '0').replace(/[^0-9.]/g, '')),
    image: product.image || '',
    stock: product.raw?.stock || 999,
    raw: product.raw || product,
  }
}

/**
 * Obtener los productos del carrito
 * @returns {Array} Array de productos en el carrito
 */
export function getCartItems() {
  const cart = localStorage.getItem(CART_STORAGE_KEY)
  return cart ? JSON.parse(cart) : []
}

/**
 * Agregar un producto al carrito
 * @param {Object} product - Producto a agregar
 * @param {number} quantity - Cantidad (default: 1)
 */
export function addToCart(product, quantity = 1) {
  const normalizedProduct = normalizeProduct(product)
  const cart = getCartItems()
  const existingItem = cart.find((item) => item.id === normalizedProduct.id)
  const stock = Number(normalizedProduct.stock ?? 0)

  if (stock <= 0) {
    alert('No hay stock disponible para este producto')
    return cart
  }

  if (existingItem) {
    existingItem.quantity = Math.min(existingItem.quantity + quantity, stock)
  } else {
    cart.push({
      ...normalizedProduct,
      quantity: Math.min(quantity, stock),
    })
  }

  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
  return cart
}

/**
 * Eliminar un producto del carrito
 * @param {number} productId - ID del producto a eliminar
 */
export function removeFromCart(productId) {
  const cart = getCartItems()
  const newCart = cart.filter((item) => item.id !== productId)
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(newCart))
  return newCart
}

/**
 * Actualizar la cantidad de un producto en el carrito
 * @param {number} productId - ID del producto
 * @param {number} quantity - Nueva cantidad
 */
export function updateCartQuantity(productId, quantity) {
  const cart = getCartItems()
  const item = cart.find((item) => item.id === productId)

  if (item) {
    item.quantity = quantity
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
  }

  return cart
}

/**
 * Limpiar el carrito
 */
export function clearCart() {
  localStorage.removeItem(CART_STORAGE_KEY)
  return []
}

/**
 * Calcular el total del carrito
 * @returns {number} Total del carrito
 */
export function getCartTotal() {
  const cart = getCartItems()
  return cart.reduce((total, item) => total + item.price * item.quantity, 0)
}

/**
 * Obtener la cantidad total de productos en el carrito
 * @returns {number} Cantidad total de productos
 */
export function getCartItemCount() {
  const cart = getCartItems()
  return cart.reduce((count, item) => count + item.quantity, 0)
}
