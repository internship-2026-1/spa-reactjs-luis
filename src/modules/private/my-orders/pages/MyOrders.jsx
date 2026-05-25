import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Table } from 'lib-components-react'
import { useAuth } from '../../../../router/AuthContext'
import { selectAllOrders, fetchOrders } from '../../../../store/slices/ordersSlice'
import '../../admin.css'
import './my-orders.css'

const STATUS_COLORS = {
  Pendiente: { background: '#fef3c7', color: '#b45309' },
  Sincronizado: { background: '#dcfce7', color: '#15803d' },
  Fallido: { background: '#fee2e2', color: '#dc2626' },
}

function StatusBadge({ status }) {
  const style = STATUS_COLORS[status] ?? STATUS_COLORS.Pendiente
  return (
    <span style={{
      background: style.background,
      color: style.color,
      padding: '6px 12px',
      borderRadius: '6px',
      fontSize: '0.875em',
      fontWeight: '500',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px'
    }}>
      ● {status}
    </span>
  )
}

export function MyOrders() {
  const dispatch = useDispatch()
  const { user } = useAuth()
  const orders = useSelector(selectAllOrders)

  useEffect(() => {
    // Cargar solo las órdenes del usuario actual (cliente)
    if (user?.id) {
      dispatch(fetchOrders({ customerId: user.id, isAdmin: false }))
    }
  }, [dispatch, user])

  return (
    <section className="admin-module" aria-labelledby="myorders-title">
      <header className="admin-module__header">
        <div className="admin-module__titles">
          <p className="admin-module__eyebrow">Mis Compras</p>
          <h1 id="myorders-title" className="admin-module__title">Mis Pedidos</h1>
        </div>
      </header>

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
          { key: 'status', header: 'ESTADO', render: (row) => <StatusBadge status={row.status} /> },
        ]}
        keyField="id"
        emptyMessage="Aún no has realizado pedidos."
        itemsPerPage={10}
      />
    </section>
  )
}
