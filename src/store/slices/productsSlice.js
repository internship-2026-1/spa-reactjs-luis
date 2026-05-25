import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiService } from '../../services/APIService'

const initialState = {
  items: [],
  loading: false,
  error: null,
}

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiService.get('/core/api/v1/products/')
      // API puede retornar array directo o un objeto {data,...}
      const payload = Array.isArray(response) ? response : response.data?.results || response.data || []

      // Normalizar para la UI: asegurar `price`, `category`, `status`, `stock`
      const mapped = (payload || []).map((p) => ({
        id: p.id || p._id || String(p.pk || ''),
        sku: p.sku || p.SKU || '',
        name: p.name || p.title || 'Sin nombre',
        price: Number(p.price ?? p.base_price ?? p.basePrice ?? 0),
        base_price: Number(p.base_price ?? p.price ?? 0),
        stock: Number(p.stock ?? 0),
        catalog_id: p.catalog_id || '',
        category: p.category || (p.metadata && p.metadata.category) || '',
        status: p.is_active === false ? 'Inactivo' : 'Activo',
        raw: p,
      }))

      return mapped
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const createProduct = createAsyncThunk(
  'products/createProduct',
  async (productData, { rejectWithValue }) => {
    try {
      const response = await apiService.post('/core/api/v1/products/', productData)
      const product = response.data || response
      
      // Normalizar el producto creado
      return {
        id: product.id || product._id || String(product.pk || ''),
        sku: product.sku || product.SKU || '',
        name: product.name || product.title || 'Sin nombre',
        price: Number(product.price ?? product.base_price ?? product.basePrice ?? 0),
        base_price: Number(product.base_price ?? product.price ?? 0),
        stock: Number(product.stock ?? 0),
        catalog_id: product.catalog_id || '',
        category: product.category || (product.metadata && product.metadata.category) || '',
        status: product.is_active === false ? 'Inactivo' : 'Activo',
        raw: product,
      }
    } catch (error) {
      return rejectWithValue(error.message || 'Error al crear el producto')
    }
  }
)

export const updateProductAsync = createAsyncThunk(
  'products/updateProduct',
  async ({ id, productData }, { rejectWithValue }) => {
    try {
      const response = await apiService.put(`/core/api/v1/products/products/${id}/`, productData)
      const product = response.data || response
      
      // Normalizar el producto actualizado
      return {
        id: product.id || product._id || String(product.pk || ''),
        sku: product.sku || product.SKU || '',
        name: product.name || product.title || 'Sin nombre',
        price: Number(product.price ?? product.base_price ?? product.basePrice ?? 0),
        base_price: Number(product.base_price ?? product.price ?? 0),
        stock: Number(product.stock ?? 0),
        catalog_id: product.catalog_id || '',
        category: product.category || (product.metadata && product.metadata.category) || '',
        status: product.is_active === false ? 'Inactivo' : 'Activo',
        raw: product,
      }
    } catch (error) {
      return rejectWithValue(error.message || 'Error al actualizar el producto')
    }
  }
)

export const deleteProductAsync = createAsyncThunk(
  'products/deleteProduct',
  async (id, { rejectWithValue }) => {
    try {
      await apiService.delete(`/core/api/v1/products/products/${id}/`)
      return id
    } catch (error) {
      return rejectWithValue(error.message || 'Error al eliminar el producto')
    }
  }
)

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    updateProduct(state, action) {
      const idx = state.items.findIndex((p) => p.id === action.payload.id)
      if (idx !== -1) state.items[idx] = { ...state.items[idx], ...action.payload }
    },
    deleteProduct(state, action) {
      state.items = state.items.filter((p) => p.id !== action.payload)
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch products
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.items = Array.isArray(action.payload) ? action.payload : []
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Create product
      .addCase(createProduct.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false
        state.items.push(action.payload)
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Update product
      .addCase(updateProductAsync.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateProductAsync.fulfilled, (state, action) => {
        state.loading = false
        const idx = state.items.findIndex((p) => p.id === action.payload.id)
        if (idx !== -1) {
          state.items[idx] = action.payload
        }
      })
      .addCase(updateProductAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Delete product
      .addCase(deleteProductAsync.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteProductAsync.fulfilled, (state, action) => {
        state.loading = false
        state.items = state.items.filter((p) => p.id !== action.payload)
      })
      .addCase(deleteProductAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { updateProduct, deleteProduct } = productsSlice.actions

export const selectProducts = (state) => state.products.items
export const selectProductById = (id) => (state) => state.products.items.find((p) => p.id === id)

export default productsSlice.reducer
