import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiService } from '../../services/APIService'

const initialShipping = {
  fullName: '',
  email: '',
  address: '',
  city: '',
  state: '',
  zip: '',
  method: 'standard',
}

const initialPayment = {
  cardNumber: '',
  cardName: '',
  expiry: '',
  cvv: '',
}

// Crear orden
export const createOrder = createAsyncThunk(
  'checkout/createOrder',
  async ({ cartItems, customerId } = {}, { rejectWithValue }) => {
    try {
      // Transformar items del carrito al formato del backend
      const products = cartItems.map((item) => ({
        product_sku: item.sku,
        quantity: item.quantity,
      }))

      const payload = { products }
      if (customerId) {
        payload.customer_id = customerId
      }

      const response = await apiService.post('/core/api/v1/orders/', payload)
      return response.data || response
    } catch (error) {
      return rejectWithValue(error.message || 'Error al crear la orden')
    }
  }
)

// Crear transacción
export const createTransaction = createAsyncThunk(
  'checkout/createTransaction',
  async ({ orderId, paymentReference }, { rejectWithValue }) => {
    try {
      const response = await apiService.post('/core/api/v1/transactions/', {
        order: orderId,
        payment_reference: paymentReference,
        status: 'approved' // Aprobar automáticamente para que se sincronice con Odoo
      })
      return response.data || response
    } catch (error) {
      return rejectWithValue(error.message || 'Error al procesar el pago')
    }
  }
)

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState: {
    step: 1,
    shipping: initialShipping,
    payment: initialPayment,
    pendingOrderId: null,
    loading: false,
    error: null,
    completedOrder: null,
  },
  reducers: {
    nextStep: (state) => {
      if (state.step < 2) state.step += 1
    },
    prevStep: (state) => {
      if (state.step > 1) state.step -= 1
    },
    updateShipping: (state, action) => {
      state.shipping = { ...state.shipping, ...action.payload }
    },
    updatePayment: (state, action) => {
      state.payment = { ...state.payment, ...action.payload }
    },
    setPendingOrderId: (state, action) => {
      state.pendingOrderId = action.payload
    },
    resetCheckout: (state) => {
      state.step = 1
      state.shipping = initialShipping
      state.payment = initialPayment
      state.pendingOrderId = null
      state.loading = false
      state.error = null
      state.completedOrder = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Order
      .addCase(createOrder.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false
        state.pendingOrderId = action.payload.id
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Create Transaction
      .addCase(createTransaction.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createTransaction.fulfilled, (state, action) => {
        state.loading = false
        state.completedOrder = action.payload
      })
      .addCase(createTransaction.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { nextStep, prevStep, updateShipping, updatePayment, setPendingOrderId, resetCheckout } =
  checkoutSlice.actions

export const selectStep = (state) => state.checkout.step
export const selectShipping = (state) => state.checkout.shipping
export const selectPayment = (state) => state.checkout.payment
export const selectPendingOrderId = (state) => state.checkout.pendingOrderId
export const selectCheckoutLoading = (state) => state.checkout.loading
export const selectCheckoutError = (state) => state.checkout.error
export const selectCompletedOrder = (state) => state.checkout.completedOrder

export default checkoutSlice.reducer
