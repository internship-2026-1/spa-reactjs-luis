import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useAuth } from '@/router/AuthContext'
import { Table, PromoCard, InfoCard, SearchBar, Button, Text } from 'lib-components-react'
import { selectAllOrders, fetchOrders } from '../../../store/slices/ordersSlice'
import './ClienteDashboard.css'

export function ClienteDashboard() {
  const { user } = useAuth()
  const dispatch = useDispatch()
  const orders = useSelector(selectAllOrders)

  // Cargar solo las órdenes del usuario actual
  useEffect(() => {
    if (user?.id) {
      dispatch(fetchOrders({ customerId: user.id, isAdmin: false }))
    }
  }, [dispatch, user])

  // Mock data - promotions
  const promotions = [
    {
      title: '20% OFF en GPUs',
      description: 'Descuento especial en tarjetas gráficas de última generación',
      backgroundColor: '#0056c3',
    },
    {
      title: 'Envío Gratis',
      description: 'En compras mayores a $500',
      backgroundColor: '#16a34a',
    },
    {
      title: 'Nuevo: RTX 5000 Series',
      description: 'Pre-ordena ahora y recibe un 10% de descuento',
      backgroundColor: '#ea580c',
    },
  ]

  // Mock data - account info
  const accountInfo = {
    name: user?.name || 'Usuario',
    email: user?.email || 'usuario@techspec.com',
    memberSince: 'Mayo 2026',
    plan: 'Premium',
  }

  const STATUS_COLORS = {
    Pendiente: '#6b7280',
    Sincronizado: '#16a34a',
    Fallido: '#dc2626',
  }

  return (
    <section className="cliente-dashboard">
      <header className="cliente-dashboard__header">
        <div>
          <Text variant="LabelLarge" style={{ color: '#6b7280' }}>
            Panel de Cliente
          </Text>
          <Text variant="HeadlineLarge" style={{ marginTop: '8px' }}>
            Mi Cuenta
          </Text>
          <Text variant="BodyLarge" style={{ color: '#6b7280', marginTop: '4px' }}>
            Gestiona tus pedidos y preferencias
          </Text>
        </div>
      </header>

      {/* Search Bar */}
      <div className="cliente-dashboard__search">
        <SearchBar
          placeholder="Buscar productos..."
          onSearch={(query) => console.log('Searching:', query)}
        />
      </div>

      {/* Promotions */}
      <div className="cliente-dashboard__section">
        <Text variant="HeadlineMedium" style={{ marginBottom: '16px' }}>
          Promociones Activas
        </Text>
        <div className="cliente-dashboard__promos">
          {promotions.map((promo, index) => (
            <PromoCard
              key={index}
              title={promo.title}
              description={promo.description}
              backgroundColor={promo.backgroundColor}
            />
          ))}
        </div>
      </div>

      {/* Order History */}
      <div className="cliente-dashboard__section">
        <Text variant="HeadlineMedium" style={{ marginBottom: '16px' }}>
          Historial de Pedidos
        </Text>
        <Table
          data={orders}
          columns={[
            { key: 'order_number', header: '# PEDIDO' },
            { key: 'date', header: 'FECHA' },
            { key: 'items', header: 'ÍTEMS' },
            { 
              key: 'total', 
              header: 'TOTAL',
              render: (row) => `Q${row.total.toFixed(2)}`
            },
            {
              key: 'status',
              header: 'ESTADO',
              render: (row) => (
                <span
                  style={{
                    padding: '4px 12px',
                    borderRadius: '4px',
                    backgroundColor: STATUS_COLORS[row.status] || '#f3f4f6',
                    color: '#fff',
                    fontSize: '12px',
                    fontWeight: '600',
                  }}
                >
                  {row.status}
                </span>
              ),
            },
          ]}
          itemsPerPage={5}
          emptyMessage="Aún no has realizado pedidos."
        />
      </div>

      {/* Account Info */}
      <div className="cliente-dashboard__section">
        <Text variant="HeadlineMedium" style={{ marginBottom: '16px' }}>
          Información de Cuenta
        </Text>
        <InfoCard
          title="Datos Personales"
          items={[
            { label: 'Nombre', value: accountInfo.name },
            { label: 'Email', value: accountInfo.email },
            { label: 'Miembro desde', value: accountInfo.memberSince },
            { label: 'Plan', value: accountInfo.plan },
          ]}
        />
      </div>
    </section>
  )
}
