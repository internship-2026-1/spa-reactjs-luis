import { createContext, useContext, useMemo, useState } from 'react'
import { LocalStorageService } from '../services/LocalStorageService'
import { authService } from '../services/AuthService'

const AuthContext = createContext(null)

/**
 * AuthProvider - Proveedor de autenticación para la aplicación
 * Maneja el estado del usuario y proporciona funciones de login/logout con JWT
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    // Obtener tokens y datos del usuario del localStorage al inicializar
    const accessToken = LocalStorageService.get('access_token')
    const refreshToken = LocalStorageService.get('refresh_token')
    const userData = LocalStorageService.get('user_data')
    
    // Verificar si el token ha expirado
    if (accessToken && !authService.isTokenExpired(accessToken)) {
      return { accessToken, refreshToken, ...userData }
    }
    
    // Si el token expiró, limpiar localStorage
    LocalStorageService.remove('access_token')
    LocalStorageService.remove('refresh_token')
    LocalStorageService.remove('user_data')
    return null
  })

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      
      /**
       * Inicia sesión con tokens JWT y datos de usuario
       * @param {string} accessToken - Token de acceso JWT
       * @param {string} refreshToken - Token de refresco JWT
       * @param {Object} userData - Datos del usuario (name, email, role, etc.)
       */
      login: (accessToken, refreshToken, userData = {}) => {
        LocalStorageService.set('access_token', accessToken)
        LocalStorageService.set('refresh_token', refreshToken)
        LocalStorageService.set('user_data', userData)
        setUser({ accessToken, refreshToken, ...userData })
      },
      
      /**
       * Cierra sesión y limpia todos los tokens
       */
      logout: () => {
        LocalStorageService.remove('access_token')
        LocalStorageService.remove('refresh_token')
        LocalStorageService.remove('user_data')
        setUser(null)
      },
      
      /**
       * Actualiza el usuario autenticado
       * @param {Object} userData - Datos del usuario
       */
      updateUser: (userData) => {
        if (userData && user) {
          const updatedUser = { ...user, ...userData }
          LocalStorageService.set('user_data', userData)
          setUser(updatedUser)
        }
      },

      /**
       * Obtiene el token de acceso actual
       * @returns {string|null}
       */
      getAccessToken: () => {
        return user?.accessToken || LocalStorageService.get('access_token')
      },

      /**
       * Obtiene el token de refresco actual
       * @returns {string|null}
       */
      getRefreshToken: () => {
        return user?.refreshToken || LocalStorageService.get('refresh_token')
      },
    }),
    [user]
  )

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

/**
 * Hook para acceder al contexto de autenticación
 * @returns {Object} Contexto de autenticación { user, isAuthenticated, login, logout, updateUser, getAccessToken, getRefreshToken }
 * @throws {Error} Si se usa fuera de un AuthProvider
 */
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }
  return ctx
}
