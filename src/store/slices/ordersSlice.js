import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiService } from '../../services/APIService'

const STORAGE_KEY = 'orders_state'

const defaultState = {
  nextOrderId: 17,
  items: [],
}

export const fetchOrders = createAsyncThunk(
  'orders/fetchOrders',
  async ({ customerId = null, isAdmin = false } = {}, { rejectWithValue }) => {
    try {
      // Si es admin, no enviar customer_id para obtener todas las órdenes
      // Si es cliente, enviar su customer_id para filtrar
      const headers = {}
      if (!isAdmin && customerId) {
        headers['x-customer-id'] = customerId
        console.log('Enviando header x-customer-id:', customerId) // Debug
      }
      
      console.log('fetchOrders params:', { customerId, isAdmin, headers }) // Debug
      
      const response = await apiService.get('/core/api/v1/orders/', {}, headers)
      const payload = Array.isArray(response) ? response : response.data?.results || response.data || []

      console.log('Orders recibidas:', payload.length) // Debug

      // Normalizar estructura para la UI
      const mapped = (payload || []).map((o) => {
        const statusMap = {
          'pending': 'Pendiente',
          'synced': 'Sincronizado',
          'failed': 'Fallido'
        }
        
        return {
          id: String(o.order_number || o.id || ''),
          order_number: String(o.order_number || ''),
          customer: o.customer_id ? String(o.customer_id) : 'Sin cliente',
          customer_id: o.customer_id,
          date: o.created_at ? new Date(o.created_at).toLocaleDateString('es-GT', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
          }) : '',
          items: Array.isArray(o.items) ? o.items.length : 0,
          total: Number(o.total_amount || 0),
          currency: o.currency || 'USD',
          status: statusMap[o.status] || 'Pendiente',
          odoo_sale_order_id: o.odoo_sale_order_id || '',
          raw: o,
        }
      })

      return mapped
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

function loadState() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : defaultState
  } catch {
    return defaultState
  }
}

function saveState(state) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {}
}

const ordersSlice = createSlice({
  name: 'orders',
  initialState: { ...loadState(), loading: false, error: null },
  reducers: {
    createOrder(state, action) {
      const id = `ORD-${String(state.nextOrderId).padStart(3, '0')}`
      state.items.unshift({ ...action.payload, id, status: 'Pendiente' })
      state.nextOrderId += 1
      saveState({ nextOrderId: state.nextOrderId, items: state.items })
    },
    confirmOrder(state, action) {
      const order = state.items.find((o) => o.id === action.payload)
      if (order) order.status = 'Confirmado'
      saveState({ nextOrderId: state.nextOrderId, items: state.items })
    },
    updateOrderStatus(state, action) {
      const order = state.items.find((o) => o.id === action.payload.id)
      if (order) order.status = action.payload.status
      saveState({ nextOrderId: state.nextOrderId, items: state.items })
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false
        state.items = Array.isArray(action.payload) ? action.payload : []
        saveState({ nextOrderId: state.nextOrderId, items: state.items })
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { createOrder, confirmOrder, updateOrderStatus } = ordersSlice.actions

export const selectAllOrders = (state) => state.orders.items
export const selectMyOrders = (userId) => (state) => state.orders.items.filter((o) => o.userId === userId)
export const selectNextOrderId = (state) => state.orders.nextOrderId
export const selectLastOrder = (state) => state.orders.items[0] ?? null

export default ordersSlice.reducer
