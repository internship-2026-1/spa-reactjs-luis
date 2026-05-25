import { apiService } from './APIService'

/**
 * Servicio de autenticación que maneja login, registro y gestión de tokens JWT
 */
class AuthService {
  /**
   * Inicia sesión con email y contraseña
   * @param {string} email - Email del usuario
   * @param {string} password - Contraseña del usuario
   * @returns {Promise<{access: string, refresh: string, user: Object}>}
   */
  async login(email, password) {
    try {
      const response = await apiService.post('/user/api/v1/auth/login/', {
        email,
        password,
      })

      const { access, refresh } = response.data || response

      // Decodificar el token JWT para obtener información del usuario
      const userInfo = this.decodeToken(access)

      return {
        access,
        refresh,
        user: userInfo,
      }
    } catch (error) {
      console.error('Error en login:', error)
      throw error
    }
  }

  /**
   * Registra un nuevo usuario
   * @param {Object} userData - Datos del usuario
   * @param {string} userData.username - Nombre de usuario
   * @param {string} userData.email - Email
   * @param {string} userData.password - Contraseña
   * @param {string} userData.first_name - Nombre
   * @param {string} userData.last_name - Apellido
   * @param {string} userData.phone - Teléfono
   * @returns {Promise<Object>}
   */
  async register(userData) {
    try {
      const response = await apiService.post('/user/api/v1/register/', {
        username: userData.username,
        email: userData.email,
        password: userData.password,
        first_name: userData.first_name,
        last_name: userData.last_name,
        phone: userData.phone,
        role: 'b2c', // Siempre b2c por defecto
      })

      return response.data || response
    } catch (error) {
      console.error('Error en registro:', error)
      throw error
    }
  }

  /**
   * Actualiza el perfil del usuario
   * @param {Object} userData - Datos a actualizar
   * @param {string} userData.first_name - Nombre
   * @param {string} userData.last_name - Apellido
   * @returns {Promise<Object>}
   */
  async updateProfile(userData) {
    try {
      const response = await apiService.patch('/user/api/v1/profile/update/', {
        first_name: userData.first_name,
        last_name: userData.last_name,
      })

      return response.data || response
    } catch (error) {
      console.error('Error al actualizar perfil:', error)
      throw error
    }
  }

  /**
   * Refresca el token de acceso usando el refresh token
   * @param {string} refreshToken - Token de refresco
   * @returns {Promise<{access: string}>}
   */
  async refreshToken(refreshToken) {
    try {
      const response = await apiService.post('/user/api/v1/token/refresh/', {
        refresh: refreshToken,
      })

      return response.data || response
    } catch (error) {
      console.error('Error al refrescar token:', error)
      throw error
    }
  }

  /**
   * Decodifica un token JWT para extraer la información del usuario
   * @param {string} token - Token JWT
   * @returns {Object} Información del usuario
   */
  decodeToken(token) {
    try {
      const base64Url = token.split('.')[1]
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      )

      const payload = JSON.parse(jsonPayload)
      console.log('JWT Payload:', payload) // Debug

      // Mapear roles del backend al frontend
      const roleMap = {
        admin: 'admin',
        b2c: 'cliente',
        b2b: 'empresa',
      }

      // El JWT de Django Simple JWT tiene estos campos por defecto
      const userInfo = {
        id: payload.user_id || payload.sub || '',
        email: payload.email || '',
        name: payload.first_name || payload.name || '',
        lastName: payload.last_name || '',
        role: roleMap[payload.role] || 'cliente',
        username: payload.username || '',
      }

      console.log('User Info Decoded:', userInfo) // Debug

      return userInfo
    } catch (error) {
      console.error('Error al decodificar token:', error)
      return {}
    }
  }

  /**
   * Verifica si un token JWT ha expirado
   * @param {string} token - Token JWT
   * @returns {boolean}
   */
  isTokenExpired(token) {
    try {
      const base64Url = token.split('.')[1]
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      )

      const payload = JSON.parse(jsonPayload)
      const exp = payload.exp * 1000 // Convertir a milisegundos

      return Date.now() >= exp
    } catch (error) {
      return true
    }
  }
}

export const authService = new AuthService()
