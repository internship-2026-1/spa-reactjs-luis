import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../../../router/AuthContext'
import { selectRoleRedirect } from '../../../../common/utils/selectRoleRedirect'
import { authService } from '../../../../services/AuthService'
import { Button, Text } from 'lib-components-react'
import loginImage from '../../../../assets/images/login-image.png'
import emailIcon from '../../../../assets/icons/email-icon.svg'
import passwordIcon from '../../../../assets/icons/password-icon.svg'
import googleIcon from '../../../../assets/icons/google-icon.jpg'
import sshIcon from '../../../../assets/icons/ssh-icon.svg'
import controlIcon from '../../../../assets/icons/control-icon.svg'
import speedIcon from '../../../../assets/icons/speed-icon.svg'
import './login.css'

/**
 * Página de inicio de sesión
 */
export function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const isMountedRef = useRef(true)

  const from = location.state?.from?.pathname || '/dashboard'

  useEffect(() => {
    return () => {
      isMountedRef.current = false
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const hasEmail = email.trim() !== ''
    const hasPassword = password.trim() !== ''

    if (!hasEmail || !hasPassword) {
      setError('Email y contraseña son obligatorios')
      return
    }

    setLoading(true)

    try {
      // Llamar al backend real
      const response = await authService.login(email, password)
      
      // Login con tokens JWT
      login(response.access, response.refresh, response.user)
      
      // Redirigir según el rol del usuario
      navigate(selectRoleRedirect(response.user.role), { replace: true })
    } catch (error) {
      console.error('Error en login:', error)
      
      // Manejar diferentes tipos de errores
      if (isMountedRef.current) {
        if (error.response?.status === 401) {
          setError('Credenciales inválidas')
        } else if (error.response?.data?.message) {
          setError(error.response.data.message)
        } else {
          setError('Error en inicio de sesión. Intenta nuevamente.')
        }
      }
    } finally {
      if (isMountedRef.current) {
        setLoading(false)
      }
    }
  }

  return (
    <div className="login-page">
      <div className="login-page__body">

        {/* Panel izquierdo */}
        <div className="login-page__panel-left" style={{ backgroundImage: `url(${loginImage})` }}>
          <div className="login-page__panel-left-overlay" />

          <div className="login-page__logo">
            <Link to="/" className="login-page__logo-text">TECHSPEC</Link>
          </div>

          <div className="login-page__panel-left-bottom">
            <div>
              <h2 className="login-page__branding-title">
                Ingeniería para el<br />rendimiento extremo.
              </h2>
              <p className="login-page__branding-text">
                Accede a tu panel de configuración técnica y gestiona tus
                componentes con precisión quirúrgica.
              </p>
            </div>
            <div className="login-page__stats">
              <span className="login-page__stat-label">
                <img src={controlIcon} alt="" className="login-page__stat-icon" />
                Control Total
              </span>
              <span className="login-page__stat-label">
                <img src={speedIcon} alt="" className="login-page__stat-icon" />
                Auto Velocidad
              </span>
            </div>
          </div>
        </div>

        {/* Panel derecho */}
        <div className="login-page__panel-right">
          <div className="login-page__form-container">

            <div className="login-page__title">
              <Text variant="HeadlineLarge">Iniciar Sesión</Text>
            </div>
            <div className="login-page__subtitle">
              <Text variant="BodyLarge">
                Introduce tus credenciales para acceder a tu cuenta profesional
              </Text>
            </div>

            {error && (
              <div className="login-page__error">
                <Text variant="BodyLarge">{error}</Text>
              </div>
            )}

            <form onSubmit={handleSubmit}>

              {/* Email */}
              <div className="login-page__field">
                <label className="login-page__field-label">Correo Electrónico</label>
                <div className="login-page__input-wrapper">
                  <img src={emailIcon} alt="" className="login-page__input-icon" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      setError('')
                    }}
                    placeholder="nombre@techspec.com"
                  />
                </div>
              </div>

              {/* Contraseña */}
              <div className="login-page__field">
                <div className="login-page__password-header">
                  <label className="login-page__password-label">Contraseña</label>
                  <a href="#" className="login-page__forgot-link">¿Olvidaste tu contraseña?</a>
                </div>
                <div className="login-page__input-wrapper">
                  <img src={passwordIcon} alt="" className="login-page__input-icon" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      setError('')
                    }}
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {/* Recordarme */}
              <div className="login-page__remember">
                <input
                  type="checkbox"
                  id="rememberMe"
                  className="login-page__remember-checkbox"
                  checked={false}
                  onChange={() => {}}
                />
                <label htmlFor="rememberMe" className="login-page__remember-label">
                  Mantener sesión iniciada
                </label>
              </div>

              {/* Submit */}
              <div className="login-page__submit">
                <Button type="submit" variant="primary" size="full" disabled={loading}>
                  {loading ? 'Entrando...' : 'Entrar al Sistema'}
                </Button>
              </div>

            </form>

            {/* Divider */}
            <div className="login-page__divider">
              <div className="login-page__divider-line" />
              <Text variant="LabelLarge">O CONTINUAR CON</Text>
              <div className="login-page__divider-line" />
            </div>

            {/* Social */}
            <div className="login-page__social">
              <div className="login-page__social-btn">
                <Button variant="secondary" size="md">
                  <img src={googleIcon} alt="Google" className="login-page__social-icon" />
                  Google
                </Button>
              </div>
              <div className="login-page__social-btn">
                <Button variant="secondary" size="md">
                  <img src={sshIcon} alt="SSH" className="login-page__social-icon" />
                  SSH Key
                </Button>
              </div>
            </div>

            {/* Registro */}
            <div className="login-page__signup">
              <Text variant="BodyLarge">
                ¿No tienes una cuenta?{' '}
                <Link to="/register">Crear cuenta</Link>
              </Text>
            </div>

          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="login-page__footer">
        <div className="login-page__footer-brand">
          <span className="login-page__footer-logo-text">TECHSPEC</span>
          <p className="login-page__footer-copyright-text">
            © 2024 TECHSPEC. ENGINEERED FOR PERFORMANCE
          </p>
        </div>
        <div className="login-page__footer-links">
          <div>
            <p className="login-page__footer-col-title">Legal</p>
            <a href="#" className="login-page__footer-link">PRIVACY POLICY</a>
            <a href="#" className="login-page__footer-link">TERMS OF SERVICE</a>
          </div>
          <div>
            <p className="login-page__footer-col-title">Soporte</p>
            <a href="#" className="login-page__footer-link">TECHNICAL SPECS</a>
            <a href="#" className="login-page__footer-link">SUPPORT</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
