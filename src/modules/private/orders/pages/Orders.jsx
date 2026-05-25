import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Table, FormField, Select, SearchBar } from 'lib-components-react'
import { selectAllOrders, updateOrderStatus, fetchOrders } from '../../../../store/slices/ordersSlice'
import { Modal } from '../../../../components/Modal'
import '../../admin.css'
import './orders.css'

const STATUS_OPTIONS = ['Pendiente', 'Sincronizado', 'Fallido']

const STATUS_COLORS = {
  Pendiente: { background: '#fef3c7', color: '#b45309' },
  Sincronizado: { background: '#dcfce7', color: '#15803d' },
  Fallido: { background: '#fee2e2', color: '#dc2626' },
}

const EditIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
)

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

function Detail({ label, value }) {
  return (
    <div>
      <p className="orders__detail-label">{label}</p>
      <p className="orders__detail-value">{value}</p>
    </div>
  )
}

export function Orders() {
  const dispatch = useDispatch()
  const orders = useSelector(selectAllOrders)
  const [selected, setSelected] = useState(null)
  const [newStatus, setNewStatus] = useState('')
  const [query, setQuery] = useState('')

  useEffect(() => {
    // Admin ve todas las órdenes (sin filtro de customer_id)
    dispatch(fetchOrders({ isAdmin: true }))
  }, [dispatch])

  const filtered = orders.filter((order) => {
    const q = query.toLowerCase()
    return (
      order.id.toLowerCase().includes(q) ||
      order.customer.toLowerCase().includes(q) ||
      order.status.toLowerCase().includes(q)
    )
  })

  const openDetail = (order) => {
    setSelected(order)
    setNewStatus(order.status)
  }

  const handleSave = () => {
    if (selected) {
      dispatch(updateOrderStatus({ id: selected.id, status: newStatus }))
      setSelected(null)
    }
  }

  return (
    <section className="admin-module" aria-labelledby="orders-title">
      <header className="admin-module__header">
        <div className="admin-module__titles">
          <p className="admin-module__eyebrow">Administración</p>
          <h1 id="orders-title" className="admin-module__title">Pedidos</h1>
        </div>
        <div className="admin-module__actions">
          <SearchBar query={query} onQueryChange={setQuery} onSearch={() => {}} placeholder="Buscar…" buttonText="Buscar" />
        </div>
      </header>

      <Table
        data={filtered}
        columns={[
          { key: 'order_number', header: '# PEDIDO' },
          { key: 'customer', header: 'CLIENTE' },
          { key: 'date', header: 'FECHA' },
          { key: 'items', header: 'ÍTEMS' },
          { 
            key: 'total', 
            header: 'TOTAL', 
            render: (row) => {
              const symbol = row.currency === 'USD' ? 'Q' : 'Q'
              return `${symbol}${row.total.toFixed(2)}`
            }
          },
          { key: 'status', header: 'ESTADO', render: (row) => <StatusBadge status={row.status} /> },
          {
            key: 'actions',
            header: 'ACCIONES',
            render: (row) => (
              <button
                style={{
                  border: '1px solid #d1d5db',
                  borderRadius: 8,
                  padding: 8,
                  background: '#fff',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#f3f4f6'
                  e.currentTarget.style.borderColor = '#9ca3af'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#fff'
                  e.currentTarget.style.borderColor = '#d1d5db'
                }}
                onClick={() => openDetail(row)}
                title="Ver detalles"
              >
                <EditIcon />
              </button>
            ),
          },
        ]}
        keyField="id"
        emptyMessage="No hay pedidos."
        itemsPerPage={10}
      />

      {selected && (
        <Modal title={`Pedido ${selected.order_number}`} onClose={() => setSelected(null)} onConfirm={handleSave} confirmLabel="Actualizar estado">
          <div className="orders__detail-grid">
            <Detail label="Cliente ID" value={selected.customer} />
            <Detail label="Fecha" value={selected.date} />
            <Detail label="Ítems" value={selected.items} />
            <Detail label="Total" value={`${selected.currency === 'USD' ? '$' : 'Q'}${selected.total.toFixed(2)}`} />
            {selected.odoo_sale_order_id && (
              <Detail label="ID Odoo" value={selected.odoo_sale_order_id} />
            )}
          </div>
          <FormField label="Estado" name="status">
            <Select value={newStatus} onChange={(e) => setNewStatus(e.target.value)}>
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </Select>
          </FormField>
        </Modal>
      )}
    </section>
  )
}
