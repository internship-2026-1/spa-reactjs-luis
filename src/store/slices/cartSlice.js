import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addItem: (state, action) => {
      const existing = state.items.find((i) => i.id === action.payload.id)
      if (existing) {
        existing.quantity += 1
      } else {
        state.items.push({ ...action.payload, quantity: 1 })
      }
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload
      const item = state.items.find((i) => i.id === id)
      if (item) item.quantity = Math.max(1, quantity)
    },
    removeItem: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload)
    },
    clearCart: (state) => {
      state.items = []
    },
  },
})

export const { addItem, updateQuantity, removeItem, clearCart } = cartSlice.actions

export const selectCartItems = (state) => state.cart.items
export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.quantity, 0)

const parsePrice = (priceStr = '') =>
  parseFloat(
    priceStr.replace(/[€$\s]/g, '').replace(/\./g, '').replace(',', '.')
  ) || 0

export const selectCartSubtotal = (state) =>
  state.cart.items.reduce(
    (sum, item) => sum + parsePrice(item.price) * item.quantity,
    0
  )

export default cartSlice.reducer
