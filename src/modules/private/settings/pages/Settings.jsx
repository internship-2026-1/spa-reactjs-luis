import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, FormField, Input } from 'lib-components-react'
import { useAuth } from '../../../../router/AuthContext'
import { authService } from '../../../../services/AuthService'
import '../../admin.css'
import './settings.css'

/**
 * Página de Configuración/Perfil - Ruta privada
 */
export function Settings() {
  const navigate = useNavigate()
  const { logout, user, updateUser } = useAuth()
  const [profileData, setProfileData] = useState({
    firstName: user?.name || '',
    lastName: user?.lastName || '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    if (!profileData.firstName || !profileData.lastName) {
      setError('Nombre y apellido son obligatorios')
      return
    }

    setLoading(true)

    try {
      // Llamar al backend para actualizar el perfil
      const response = await authService.updateProfile({
        first_name: profileData.firstName,
        last_name: profileData.lastName,
      })

      // Actualizar el contexto de usuario
      updateUser({
        ...user,
        name: profileData.firstName,
        lastName: profileData.lastName,
      })

      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (error) {
      console.error('Error al actualizar perfil:', error)
      
      if (error.response?.data?.message) {
        setError(error.response.data.message)
      } else {
        setError('Error al actualizar el perfil. Intenta nuevamente.')
      }
    } finally {
      setLoading(false)
    }
  }

  const setField = (field) => (event) => {
    setProfileData((previous) => ({ ...previous, [field]: event.target.value }))
    setError('')
    setSuccess(false)
  }

  return (
    <section className="admin-module" aria-labelledby="settings-title">
      <header className="admin-module__header">
        <div className="admin-module__titles">
          <p className="admin-module__eyebrow">Configuración</p>
          <h1 id="settings-title" className="admin-module__title">Mi Perfil</h1>
        </div>
        <div className="admin-module__actions">
          <Button variant="secondary" onClick={handleLogout}>
            Cerrar Sesión
          </Button>
        </div>
      </header>

      <div className="settings-container">
        <div className="settings-card">
          <div className="settings-card__header">
            <div className="settings-card__avatar">
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <h2 className="settings-card__title">
              {profileData.firstName} {profileData.lastName}
            </h2>
            <p className="settings-card__subtitle">{user?.email}</p>
          </div>

          {error && (
            <div className="settings-error">
              {error}
            </div>
          )}

          {success && (
            <div className="settings-success">
              Perfil actualizado correctamente
            </div>
          )}

          <form onSubmit={handleSaveProfile} className="settings-form">
            <FormField label="Nombre" name="firstName">
              <Input
                type="text"
                value={profileData.firstName}
                onChange={setField('firstName')}
                placeholder="Ingresa tu nombre"
                required
              />
            </FormField>

            <FormField label="Apellido" name="lastName">
              <Input
                type="text"
                value={profileData.lastName}
                onChange={setField('lastName')}
                placeholder="Ingresa tu apellido"
                required
              />
            </FormField>

            <div className="settings-form__actions">
              <Button type="submit" variant="primary" size="full" disabled={loading}>
                {loading ? 'Guardando...' : 'Guardar Cambios'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
