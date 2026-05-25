import { Routes, Route, Navigate } from 'react-router-dom'
import { Home } from '../modules/public/home/pages/Home'
import { Login } from '../modules/public/auth/pages/Login'
import { Register } from '../modules/public/register/pages/Register'
import Pruebas from '../modules/public/pruebas/pages/Pruebas'
import { Cart } from '../modules/public/cart/pages/Cart'
import { Checkout } from '../modules/public/checkout/pages/Checkout'
import { CheckoutSuccess } from '../modules/public/checkout/pages/Success'
import { ProductDetail } from '../modules/public/productDetail/pages/ProductDetail'
import { Dashboard } from '../modules/private/dashboard/pages/Dashboard'
import { EmpresaDashboard } from '../modules/private/empresa/EmpresaDashboard'
import { Settings } from '../modules/private/settings/pages/Settings'
import { Categories } from '../modules/private/categories/pages/Categories'
import { Products } from '../modules/private/products/pages/Products'
import { Orders } from '../modules/private/orders/pages/Orders'
import { Users } from '../modules/private/users/pages/Users'
import { Integration } from '../modules/private/integration/pages/Integration'
import { MyOrders } from '../modules/private/my-orders/pages/MyOrders'
import { NotFound } from '../pages/NotFound'
import { PrivateRoute } from './PrivateRoute'
import { PublicRoute } from './PublicRoute'
import { CartRoute } from './CartRoute'
import { SimpleLayout } from '../layouts/SimpleLayout'
import { MainLayout } from '../layouts/MainLayout'
import { PublicLayout } from '../layouts/PublicLayout'
import { AuthLayout } from '../layouts/AuthLayout'
import { EmpresaLayout } from '../layouts/EmpresaLayout'
import { RoleLayout } from './RoleLayout'

/**
 * Definición de todas las rutas de la aplicación
 * Incluye rutas públicas, privadas, storefront y rutas por rol
 */
export function AppRoutes() {
  return (
    <Routes>
      {/* Redirigir / a /home */}
      <Route path="/" element={<Navigate to="/home" replace />} />

      {/* Rutas públicas con Navbar y Footer */}
      <Route element={<PublicLayout />}>
        <Route
          path="/home"
          element={
            <PublicRoute>
              <Home />
            </PublicRoute>
          }
        />
        <Route path="/pruebas" element={<Pruebas />} />
      </Route>

      {/* Rutas de autenticación sin navbar/footer */}
      <Route element={<AuthLayout />}>
        <Route
          path="/login"
          element={
            <PublicRoute authOnly={true}>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute authOnly={true}>
              <Register />
            </PublicRoute>
          }
        />
      </Route>

      {/* Rutas simples sin navbar/footer */}
      <Route element={<SimpleLayout />}>
        <Route
          path="/cart"
          element={
            <CartRoute>
              <Cart />
            </CartRoute>
          }
        />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/checkout/success" element={<CheckoutSuccess />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Route>

      {/* Rutas con MainLayout (navbar y footer) */}
      <Route element={<MainLayout />}>
        <Route
          path="/settings"
          element={
            <PrivateRoute>
              <Settings />
            </PrivateRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <PrivateRoute>
              <MyOrders />
            </PrivateRoute>
          }
        />
        <Route path="/perfil" element={<Navigate to="/settings" replace />} />
      </Route>

      {/* Rutas privadas con layout según rol */}
      <Route element={<RoleLayout />}>
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />
        <Route
          path="/productos"
          element={<Products />}
        />
        <Route
          path="/categorias"
          element={<Categories />}
        />
        <Route
          path="/pedidos"
          element={<Orders />}
        />
        <Route
          path="/usuarios"
          element={<Users />}
        />
        <Route
          path="/integracion"
          element={<Integration />}
        />
      </Route>

      {/* Rutas Empresa */}
      <Route element={<EmpresaLayout />}>
        <Route
          path="/dashboard"
          element={<EmpresaDashboard />}
        />
        <Route
          path="/productos"
          element={<Products />}
        />
        <Route
          path="/pedidos"
          element={<Orders />}
        />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
