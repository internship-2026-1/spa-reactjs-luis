import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiService } from '../../services/APIService'

// Imágenes placeholder disponibles
const PLACEHOLDER_IMAGES = [
  'https://placehold.co/280x180/0d1117/ffffff?text=CPU',
  'https://placehold.co/280x180/0d1117/ffffff?text=GPU',
  'https://placehold.co/280x180/0d1117/ffffff?text=RAM',
  'https://placehold.co/280x180/0d1117/ffffff?text=MB',
  'https://placehold.co/280x180/0d1117/ffffff?text=Mouse',
  'https://placehold.co/280x180/0d1117/ffffff?text=SSD',
  'https://placehold.co/280x180/0d1117/ffffff?text=AIO',
  'https://placehold.co/280x180/0d1117/ffffff?text=PSU',
]

// Función para obtener una imagen aleatoria
const getRandomImage = () => {
  return PLACEHOLDER_IMAGES[Math.floor(Math.random() * PLACEHOLDER_IMAGES.length)]
}

const initialState = {
  activeCategory: 'Todos',
  products: [],
  loading: false,
  error: null,
}

export const fetchHomeProducts = createAsyncThunk(
  'home/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiService.get('/core/api/v1/products/')
      const payload = Array.isArray(response) ? response : response.data?.results || response.data || []

      // Normalizar productos para el home
      const mapped = (payload || []).map((p) => ({
        id: p.id || p._id || String(p.pk || ''),
        title: p.name || p.title || 'Sin nombre',
        category: p.catalog_id || 'Sin categoría',
        badge: (p.name || '').toUpperCase(),
        description: p.description || `${p.name} · SKU: ${p.sku}`,
        tags: [
          `SKU: ${p.sku}`,
          `Stock: ${p.stock}`,
          p.is_active ? 'Activo' : 'Inactivo'
        ],
        price: `Q${Number(p.base_price || p.price || 0).toFixed(2)}`,
        image: (p.images && p.images.length > 0) ? p.images[0] : getRandomImage(),
        raw: p,
      }))

      return mapped
    } catch (error) {
      return rejectWithValue(error.message || 'Error al cargar productos')
    }
  }
)

const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {
    setActiveCategory: (state, action) => {
      state.activeCategory = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHomeProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchHomeProducts.fulfilled, (state, action) => {
        state.loading = false
        state.products = action.payload
      })
      .addCase(fetchHomeProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { setActiveCategory } = homeSlice.actions

export const selectActiveCategory = (state) => state.home.activeCategory
export const selectFilteredProducts = (state) => {
  const { products, activeCategory } = state.home
  return activeCategory === 'Todos'
    ? products
    : products.filter((p) => p.category === activeCategory)
}
export const selectHomeLoading = (state) => state.home.loading
export const selectHomeError = (state) => state.home.error

export default homeSlice.reducer
