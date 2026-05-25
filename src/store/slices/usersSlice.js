import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { apiService } from '../../services'

const initialState = {
  items: [],
  loading: false,
  error: null,
  message: '',
}

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiService.get('/user/api/v1/users/')
      const payload = response.data || response
      
      return Array.isArray(payload) ? payload : []
    } catch (error) {
      return rejectWithValue(error.response?.data ?? error.message)
    }
  }
)

export const updateUserRole = createAsyncThunk(
  'users/updateUserRole',
  async ({ userId, role }, { rejectWithValue }) => {
    try {
      const response = await apiService.patch(`/user/api/v1/users/${userId}/`, {
        role,
      })
      const payload = response.data || response
      
      return payload
    } catch (error) {
      return rejectWithValue(error.response?.data ?? error.message)
    }
  }
)

export const createUser = createAsyncThunk(
  'users/createUser',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await apiService.post('/user/api/v1/register/', userData)
      const payload = response.data || response
      
      return payload
    } catch (error) {
      return rejectWithValue(error.response?.data ?? error.message)
    }
  }
)

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Fetch Users
    builder.addCase(fetchUsers.pending, (state) => {
      state.loading = true
      state.error = null
      state.message = 'Cargando usuarios...'
    })
    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      state.loading = false
      state.error = null
      state.message = 'Usuarios cargados correctamente'
      state.items = action.payload
    })
    builder.addCase(fetchUsers.rejected, (state, action) => {
      state.loading = false
      state.error = action.payload
      state.message = 'Error al cargar usuarios'
    })
    
    // Update User Role
    builder.addCase(updateUserRole.pending, (state) => {
      state.loading = true
      state.error = null
      state.message = 'Actualizando rol...'
    })
    builder.addCase(updateUserRole.fulfilled, (state, action) => {
      state.loading = false
      state.error = null
      state.message = 'Rol actualizado correctamente'
      
      // Actualizar el usuario en la lista
      const index = state.items.findIndex((user) => user.id === action.payload.id)
      if (index !== -1) {
        state.items[index] = action.payload
      }
    })
    builder.addCase(updateUserRole.rejected, (state, action) => {
      state.loading = false
      state.error = action.payload
      state.message = 'Error al actualizar rol'
    })
    
    // Create User
    builder.addCase(createUser.pending, (state) => {
      state.loading = true
      state.error = null
      state.message = 'Creando usuario...'
    })
    builder.addCase(createUser.fulfilled, (state, action) => {
      state.loading = false
      state.error = null
      state.message = 'Usuario creado correctamente'
      state.items.unshift(action.payload)
    })
    builder.addCase(createUser.rejected, (state, action) => {
      state.loading = false
      state.error = action.payload
      state.message = 'Error al crear usuario'
    })
  },
})

export const selectAllUsers = (state) => state.users.items
export const selectUsersLoading = (state) => state.users.loading
export const selectUsersError = (state) => state.users.error
export const selectUsersMessage = (state) => state.users.message

export default usersSlice.reducer
