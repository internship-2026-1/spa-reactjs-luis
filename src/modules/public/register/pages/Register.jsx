import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authService } from '../../../../services/AuthService'
import { Button, Text } from 'lib-components-react'
import registroImage from '../../../../assets/images/registro.png'
import van from '../../../../assets/icons/conf-van.png'
import opt from '../../../../assets/icons/rendimiento.svg'
import emailIcon from '../../../../assets/icons/email-icon.svg'
import passwordIcon from '../../../../assets/icons/password-icon.svg'
import userIcon from '../../../../assets/icons/email-icon.svg' // Reutilizando el icono
import './register.css'

export function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    username: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    terms: false,
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (field) => (event) => {
    setForm({ ...form, [field]: event.target.value })
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    // Validaciones
    if (!form.username || !form.firstName || !form.lastName || !form.email || !form.phone || !form.password || !form.confirmPassword) {
      setError('Completa todos los campos')
      return
    }

    if (form.password !== form.confirmPassword) {
      setError('Las contraseñas no coinciden')
      return
    }

    if (form.password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres')
      return
    }

    if (!form.terms) {
      setError('Debes aceptar los términos y condiciones')
      return
    }

    // Validar formato de teléfono
    const phoneRegex = /^\+?[1-9]\d{7,14}$/
    if (!phoneRegex.test(form.phone)) {
      setError('Formato de teléfono inválido. Ejemplo: +50212345678')
      return
    }

    setLoading(true)

    try {
      // Llamar al backend real
      await authService.register({
        username: form.username,
        email: form.email,
        password: form.password,
        first_name: form.firstName,
        last_name: form.lastName,
        phone: form.phone,
      })

      // Registro exitoso, redirigir al login
      alert('Registro exitoso. Por favor inicia sesión.')
      navigate('/login', { replace: true })
    } catch (error) {
      console.error('Error en registro:', error)
      console.error('Error response:', error.response) // Debug

      // Manejar diferentes tipos de errores
      if (error.response?.data) {
        const errorData = error.response.data
        
        // Si viene en formato de success_response del backend
        if (errorData.data) {
          if (errorData.data.username) {
            setError(Array.isArray(errorData.data.username) ? errorData.data.username[0] : errorData.data.username)
          } else if (errorData.data.email) {
            setError(Array.isArray(errorData.data.email) ? errorData.data.email[0] : errorData.data.email)
          } else if (errorData.data.password) {
            setError(Array.isArray(errorData.data.password) ? errorData.data.password[0] : errorData.data.password)
          } else if (errorData.data.phone) {
            setError(Array.isArray(errorData.data.phone) ? errorData.data.phone[0] : errorData.data.phone)
          } else {
            setError(errorData.message || 'Error en el registro')
          }
        }
        // Si viene directamente
        else if (errorData.username) {
          setError(Array.isArray(errorData.username) ? errorData.username[0] : errorData.username)
        } else if (errorData.email) {
          setError(Array.isArray(errorData.email) ? errorData.email[0] : errorData.email)
        } else if (errorData.password) {
          setError(Array.isArray(errorData.password) ? errorData.password[0] : errorData.password)
        } else if (errorData.phone) {
          setError(Array.isArray(errorData.phone) ? errorData.phone[0] : errorData.phone)
        } else if (errorData.message) {
          setError(errorData.message)
        } else {
          setError('Error en el registro. Verifica los datos.')
        }
      } else {
        setError('Error de conexión. Intenta nuevamente.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="signup-page">
      {/* Navbar simplificado */}
      <header className="signup-page__navbar">
        <span className="signup-page__navbar-logo">TECHSPEC</span>
        <Link to="/" className="signup-page__navbar-back">
          ← Volver al inicio
        </Link>
      </header>

      <main className="signup-page__main">
        <div className="signup-page__body">

          {/* Panel izquierdo */}
          <div className="signup-page__panel-left" style={{ backgroundImage: `url(${registroImage})` }}>
            <div className="signup-page__panel-left-overlay" />
            <div className="signup-page__panel-left-bottom">
              <h2 className="signup-page__branding-title">
                Potencia tu<br />ingeniería.
              </h2>
              <p className="signup-page__branding-text">
                Únete a la comunidad de élite para entusiastas del hardware y profesionales del rendimiento técnico.
              </p>
              <div className="signup-page__features">
                <div className="signup-page__feature-item">
                  <span className="login-page__stat-label">
                                  <img src={van} alt="" className="login-page__stat-icon" />
                                </span>
                  <div>
                    <p className="signup-page__feature-title">Configuraciones de Vanguardia</p>
                    <p className="signup-page__feature-desc">Acceso a las especificaciones más recientes.</p>
                  </div>
                </div>
                <div className="signup-page__feature-item">
                  <span className="signup-page__feature-icon">
                    <img src={opt} alt="" className="login-page__stat-icon" />
                  </span>
                  <div>
                    <p className="signup-page__feature-title">Optimización Extrema</p>
                    <p className="signup-page__feature-desc">Herramientas de análisis para benchmarking.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Panel derecho */}
          <div className="signup-page__panel-right">
            <div className="signup-page__form-container">

              <div className="signup-page__title">
                <Text variant="HeadlineLarge">Crear cuenta</Text>
              </div>
              <div className="signup-page__subtitle">
                <Text variant="BodyLarge">
                  Ingresa tus datos para comenzar tu experiencia técnica.
                </Text>
              </div>

              {error && (
                <div className="signup-page__error">
                  <Text variant="BodyLarge">{error}</Text>
                </div>
              )}

              <form onSubmit={handleSubmit}>

                {/* Username */}
                <div className="signup-page__field">
                  <label className="signup-page__field-label">Nombre de Usuario</label>
                  <div className="signup-page__input-wrapper">
                    <img src={userIcon} alt="" className="signup-page__input-icon" />
                    <input
                      type="text"
                      value={form.username}
                      onChange={handleChange('username')}
                      placeholder="Ej. juanperez"
                      minLength={3}
                    />
                  </div>
                </div>

                {/* Nombre + Apellido en fila */}
                <div className="signup-page__row">
                  <div className="signup-page__field">
                    <label className="signup-page__field-label">Nombre</label>
                    <div className="signup-page__input-wrapper">
                      <img src={emailIcon} alt="" className="signup-page__input-icon" />
                      <input
                        type="text"
                        value={form.firstName}
                        onChange={handleChange('firstName')}
                        placeholder="Ej. Juan"
                      />
                    </div>
                  </div>
                  <div className="signup-page__field">
                    <label className="signup-page__field-label">Apellido</label>
                    <div className="signup-page__input-wrapper">
                      <img src={emailIcon} alt="" className="signup-page__input-icon" />
                      <input
                        type="text"
                        value={form.lastName}
                        onChange={handleChange('lastName')}
                        placeholder="Ej. Pérez"
                      />
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="signup-page__field">
                  <label className="signup-page__field-label">Correo Electrónico</label>
                  <div className="signup-page__input-wrapper">
                    <img src={emailIcon} alt="" className="signup-page__input-icon" />
                    <input
                      type="email"
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="usuario@techspec.com"
                    />
                  </div>
                </div>

                {/* Teléfono */}
                <div className="signup-page__field">
                  <label className="signup-page__field-label">Teléfono</label>
                  <div className="signup-page__input-wrapper">
                    <img src={emailIcon} alt="" className="signup-page__input-icon" />
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={handleChange('phone')}
                      placeholder="+50212345678"
                    />
                  </div>
                  {!error && (
                    <p className="signup-page__hint">Formato: +502XXXXXXXX (incluye código de país)</p>
                  )}
                </div>

                {/* Contraseña */}
                <div className="signup-page__field">
                  <label className="signup-page__field-label">Contraseña</label>
                  <div className="signup-page__input-wrapper">
                    <img src={passwordIcon} alt="" className="signup-page__input-icon" />
                    <input
                      type="password"
                      value={form.password}
                      onChange={handleChange('password')}
                      placeholder="Mínimo 8 caracteres"
                      minLength={8}
                    />
                  </div>
                  {!error && (
                    <p className="signup-page__hint">Debe incluir mayúscula, minúscula, número y carácter especial.</p>
                  )}
                </div>

                {/* Confirmar Contraseña */}
                <div className="signup-page__field">
                  <label className="signup-page__field-label">Confirmar Contraseña</label>
                  <div className="signup-page__input-wrapper">
                    <img src={passwordIcon} alt="" className="signup-page__input-icon" />
                    <input
                      type="password"
                      value={form.confirmPassword}
                      onChange={handleChange('confirmPassword')}
                      placeholder="Repite tu contraseña"
                    />
                  </div>
                </div>

                {/* Términos */}
                <div className="signup-page__terms">
                  <input
                    type="checkbox"
                    id="terms"
                    className="signup-page__terms-checkbox"
                    checked={form.terms}
                    onChange={(e) => setForm({ ...form, terms: e.target.checked })}
                  />
                  <label htmlFor="terms" className="signup-page__terms-label">
                    Acepto los <a href="/terms" className="signup-page__link">Términos de Servicio</a> y la <a href="/privacy" className="signup-page__link">Política de Privacidad</a> de TECHSPEC.
                  </label>
                </div>

                {/* Submit */}
                <div className="signup-page__submit">
                  <Button type="submit" variant="primary" size="full" disabled={loading}>
                    {loading ? 'Registrando...' : 'Registrar Cuenta'}
                  </Button>
                </div>

              </form>

              <div className="signup-page__footer-text">
                <Text variant="BodyLarge">
                  ¿Ya tienes una cuenta?{' '}
                  <Link to="/login" className="signup-page__link">
                    Inicia sesión aquí
                  </Link>
                </Text>
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
