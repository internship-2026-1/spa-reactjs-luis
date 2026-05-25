import { Link } from 'react-router-dom'

/**
 * Página 404 - No encontrada
 */
export function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-indigo-600 mb-4">404</h1>
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Página no encontrada
        </h2>
        <p className="text-xl text-gray-700 mb-8">
          La página que buscas no existe. Verifica la URL e intenta de nuevo.
        </p>

        <Link
          to="/"
          className="px-8 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition inline-block"
        >
          Volver a Inicio
        </Link>
      </div>
    </div>
  )
}
