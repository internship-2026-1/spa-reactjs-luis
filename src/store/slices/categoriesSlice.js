import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { apiService } from '../../services'

const initialState = {
  items: [],
  loading: false,
  error: null,
  message: '',
  nextId: 6,
}

export const getCategoriesApi = createAsyncThunk(
  'categories/getCategoriesApi',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiService.get('/core/api/v1/products/catalogs/')
      const payload = Array.isArray(response) ? response : response.data || []
      
      const categories = payload.map((catalog) => ({
        id: catalog.id || catalog._id || '',
        name: catalog.name || '',
        description: catalog.description || '',
        status: 'Activo', // Por defecto activo
        created_at: catalog.created_at,
        updated_at: catalog.updated_at,
      }))
      return categories
    } catch (error) {
      return rejectWithValue(error.response?.data ?? error.message)
    }
  }
)

export const createCategoryApi = createAsyncThunk(
  'categories/createCategoryApi',
  async (category, { rejectWithValue }) => {
    try {
      const response = await apiService.post('/core/api/v1/products/catalogs/', {
        name: category.name,
        description: category.description || '',
      })
      const catalog = response.data || response
      
      return {
        id: catalog.id || catalog._id || '',
        name: catalog.name || '',
        description: catalog.description || '',
        status: 'Activo',
        created_at: catalog.created_at,
        updated_at: catalog.updated_at,
      }
    } catch (error) {
      return rejectWithValue(error.response?.data ?? error.message)
    }
  }
)

export const deleteCategoryApi = createAsyncThunk(
  'categories/deleteCategoryApi',
  async (categoryId, { rejectWithValue }) => {
    try {
      await apiService.delete(`/core/api/v1/products/catalogs/${categoryId}/`)
      return categoryId
    } catch (error) {
      return rejectWithValue(error.response?.data ?? error.message)
    }
  }
)

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    addCategory(state, action) {
      state.items.push({ id: state.nextId, productsCount: 0, ...action.payload })
      state.nextId += 1
    },
    updateCategory(state, action) {
      const idx = state.items.findIndex((c) => c.id === action.payload.id)
      if (idx !== -1) state.items[idx] = { ...state.items[idx], ...action.payload }
    },
    deleteCategory(state, action) {
      state.items = state.items.filter((c) => c.id !== action.payload)
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getCategoriesApi.pending, (state) => {
      state.loading = true
      state.error = null
      state.message = 'Iniciando la solicitud de categorías...'
    })
    builder.addCase(getCategoriesApi.fulfilled, (state, action) => {
      state.loading = false
      state.error = null
      state.message = 'Catálogos obtenidos correctamente'
      state.items = action.payload
    })
    builder.addCase(getCategoriesApi.rejected, (state, action) => {
      state.loading = false
      state.error = action.payload
      state.message = 'Error al obtener los catálogos'
    })
    builder.addCase(createCategoryApi.pending, (state) => {
      state.loading = true
      state.error = null
      state.message = 'Iniciando la solicitud de creación del catálogo...'
    })
    builder.addCase(createCategoryApi.fulfilled, (state, action) => {
      state.loading = false
      state.error = null
      state.message = 'Catálogo creado correctamente'
      state.items.push(action.payload)
    })
    builder.addCase(createCategoryApi.rejected, (state, action) => {
      state.loading = false
      state.error = action.payload
      state.message = 'Error al crear el catálogo'
    })
    builder.addCase(deleteCategoryApi.pending, (state) => {
      state.loading = true
      state.error = null
      state.message = 'Eliminando catálogo...'
    })
    builder.addCase(deleteCategoryApi.fulfilled, (state, action) => {
      state.loading = false
      state.error = null
      state.message = 'Catálogo eliminado correctamente'
      state.items = state.items.filter((item) => item.id !== action.payload)
    })
    builder.addCase(deleteCategoryApi.rejected, (state, action) => {
      state.loading = false
      state.error = action.payload
      state.message = 'Error al eliminar el catálogo'
    })
  },
})

export const { addCategory, updateCategory, deleteCategory } = categoriesSlice.actions

export const selectCategories = (state) => state.categories.items
export const selectCategoriesLoading = (state) => state.categories.loading
export const selectCategoriesError = (state) => state.categories.error
export const selectCategoriesMessage = (state) => state.categories.message

export default categoriesSlice.reducer
