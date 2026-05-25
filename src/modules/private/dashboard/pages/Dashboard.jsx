import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useAuth } from '../../../../router/AuthContext'
import { selectAllOrders, fetchOrders } from '../../../../store/slices/ordersSlice'
import './dashboard.css'

const STATUS_MAP = {
  Pendiente: 'warning',
  Sincronizado: 'success',
  Fallido: 'danger',
}

export function Dashboard() {
  const dispatch = useDispatch()
  const { user } = useAuth()
  const orders = useSelector(selectAllOrders)
  const role = user?.role || 'admin'

  useEffect(() => {
    // Si es admin, cargar todos los pedidos
    // Si es cliente, cargar solo sus pedidos
    if (user?.id) {
      const isAdmin = role === 'admin'
      dispatch(fetchOrders({ 
        customerId: isAdmin ? null : user.id, 
        isAdmin 
      }))
    }
  }, [dispatch, user, role])

  // Obtener los últimos 5 pedidos
  const recentOrders = orders.slice(0, 5)

  // Configuración por rol
  const roleConfig = {
    admin: {
      title: 'Panel de Administración',
      subtitle: 'Resumen general de la plataforma.',
      stats: [
        { label: 'Productos',  value: 8,  sub: 'en catálogo',  mod: 'blue'   },
        { label: 'Categorías', value: 5,  sub: 'registradas',  mod: 'purple' },
        { label: 'Pedidos',    value: orders.length, sub: 'en total',     mod: 'orange' },
        { label: 'Usuarios',   value: 7,  sub: 'registrados',  mod: 'green'  },
      ],
    },
    cliente: {
      title: 'Panel de Cliente',
      subtitle: 'Gestiona tus pedidos y preferencias.',
      stats: [
        { label: 'Pedidos',    value: orders.length,  sub: 'en total',     mod: 'blue'   },
        { label: 'Gastado',    value: `Q${orders.reduce((sum, o) => sum + o.total, 0).toFixed(2)}`, sub: 'en compras', mod: 'purple' },
        { label: 'Miembro',    value: 'Premium', sub: 'desde 2026', mod: 'orange' },
        { label: 'Promociones', value: 3,  sub: 'activas',     mod: 'green'  },
      ],
    },
    empresa: {
      title: 'Gestión Empresarial',
      subtitle: 'Administra tu catálogo y métricas de negocio.',
      stats: [
        { label: 'Productos',  value: 156, sub: 'activos',     mod: 'blue'   },
        { label: 'Ventas',     value: `Q${orders.reduce((sum, o) => sum + o.total, 0).toFixed(0)}`, sub: 'total',    mod: 'purple' },
        { label: 'Clientes',   value: 1234, sub: 'registrados', mod: 'orange' },
        { label: 'Pedidos',    value: orders.length,  sub: 'totales',    mod: 'green'  },
      ],
    },
  }

  const config = roleConfig[role] || roleConfig.admin

  return (
    <section className="adm">

      {/* Header */}
      <header className="adm__header">
        <div>
          <p className="adm__eyebrow">Panel principal</p>
          <h1 className="adm__title">Bienvenido, {user?.name ?? user?.email ?? 'Usuario'}</h1>
          <p className="adm__subtitle">{config.subtitle}</p>
        </div>
      </header>

      {/* Stats */}
      <div className="adm__stats">
        {config.stats.map((s) => (
          <div key={s.label} className={`adm__stat adm__stat--${s.mod}`}>
            <span className="adm__stat-value">{s.value}</span>
            <span className="adm__stat-label">{s.label}</span>
            <span className="adm__stat-sub">{s.sub}</span>
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div className="adm__section">
        <div className="adm__section-header">
          <h2 className="adm__section-title">Pedidos recientes</h2>
          <a href="#" className="adm__section-link">Ver todos</a>
        </div>
        <div className="adm__table-wrap">
          <table className="adm__table">
            <thead>
              <tr>
                <th># PEDIDO</th>
                <th>CLIENTE</th>
                <th>FECHA</th>
                <th>TOTAL</th>
                <th>ESTADO</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.length > 0 ? (
                recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="adm__table-id">{order.order_number}</td>
                    <td>{order.customer}</td>
                    <td>{order.date}</td>
                    <td>{order.currency === 'USD' ? 'Q' : 'Q'}{order.total.toFixed(2)}</td>
                    <td>
                      <span className={`adm__badge adm__badge--${STATUS_MAP[order.status] ?? 'neutral'}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
                    No hay pedidos registrados
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </section>
  )
}
