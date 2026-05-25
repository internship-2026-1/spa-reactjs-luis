import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/router/AuthContext'
import { Table, Table2, Button, Text } from 'lib-components-react'
import './EmpresaDashboard.css'

export function EmpresaDashboard() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  // Mock data - product catalog
  const products = [
    { id: 1, name: 'RTX 4090 Ti', category: 'GPU', price: '$1,599', stock: 12, status: 'activo' },
    { id: 2, name: 'AMD Ryzen 9 7950X', category: 'CPU', price: '$699', stock: 8, status: 'activo' },
    { id: 3, name: 'Corsair DDR5 64GB', category: 'RAM', price: '$299', stock: 0, status: 'sin stock' },
    { id: 4, name: 'Samsung 990 Pro 2TB', category: 'SSD', price: '$189', stock: 15, status: 'activo' },
    { id: 5, name: 'ASUS ROG Strix Z790', category: 'Motherboard', price: '$449', stock: 6, status: 'activo' },
  ]

  // Mock data - sales progress
  const progressMetrics = [
    { actividad: 'Ventas Q1', avance: 85 },
    { actividad: 'Inventario', avance: 92 },
    { actividad: 'Satisfacción Cliente', avance: 78 },
    { actividad: 'Entregas a Tiempo', avance: 95 },
  ]

  // Mock data - company info
  const companyInfoSections = [
    {
      title: 'Información General',
      items: [
        { label: 'Nombre', value: 'TECHSPEC Enterprise' },
        { label: 'RUC', value: '20123456789' },
        { label: 'Plan', value: 'Business Premium' },
        { label: 'Contacto', value: user?.email || 'empresa@techspec.com' },
      ],
    },
    {
      title: 'Estadísticas',
      items: [
        { label: 'Productos Activos', value: '156' },
        { label: 'Ventas Totales', value: '$245,678' },
        { label: 'Clientes', value: '1,234' },
        { label: 'Pedidos Mes', value: '89' },
      ],
    },
  ]

  return (
    <section className="empresa-dashboard">
      <header className="empresa-dashboard__header">
        <div>
          <Text variant="LabelLarge" style={{ color: '#6b7280' }}>
            Panel de Empresa
          </Text>
          <Text variant="HeadlineLarge" style={{ marginTop: '8px' }}>
            Gestión Empresarial
          </Text>
          <Text variant="BodyLarge" style={{ color: '#6b7280', marginTop: '4px' }}>
            Administra tu catálogo y métricas de negocio
          </Text>
        </div>
        <Button variant="secondary" onClick={handleLogout} iconName="Arrow">
          Cerrar Sesión
        </Button>
      </header>

      {/* Quick Actions */}
      <div className="empresa-dashboard__actions">
        <Button variant="primary" iconName="Arrow">
          Agregar Producto
        </Button>
        <Button variant="secondary" iconName="Arrow">
          Exportar Catálogo
        </Button>
        <Button variant="secondary" iconName="Arrow">
          Ver Reportes
        </Button>
      </div>

      {/* Product Catalog */}
      <div className="empresa-dashboard__section">
        <Text variant="HeadlineMedium" style={{ marginBottom: '16px' }}>
          Catálogo de Productos
        </Text>
        <Table
          data={products}
          columns={[
            { key: 'name', header: 'PRODUCTO' },
            { key: 'category', header: 'CATEGORÍA' },
            { key: 'price', header: 'PRECIO' },
            { key: 'stock', header: 'STOCK' },
            {
              key: 'status',
              header: 'ESTADO',
              render: (row) => (
                <span style={{ color: row.stock === 0 ? '#dc2626' : '#16a34a' }}>
                  {row.status}
                </span>
              ),
            },
            {
              key: 'actions',
              header: 'ACCIONES',
              render: () => (
                <div style={{ display: 'flex', gap: '8px' }}>
                  <Button variant="secondary" size="sm">
                    Editar
                  </Button>
                  <Button variant="secondary" size="sm">
                    Eliminar
                  </Button>
                </div>
              ),
            },
          ]}
          itemsPerPage={5}
        />
      </div>

      {/* Sales Progress */}
      <div className="empresa-dashboard__section">
        <Text variant="HeadlineMedium" style={{ marginBottom: '16px' }}>
          Métricas de Ventas
        </Text>
        <Table2
          variant="progress"
          title="Progreso de Objetivos"
          columns={[
            { header: 'Actividad', accessor: 'actividad' },
            { header: 'Progreso', accessor: 'avance', type: 'progress' },
          ]}
          rows={progressMetrics}
        />
      </div>

      {/* Company Specifications */}
      <div className="empresa-dashboard__section">
        <Text variant="HeadlineMedium" style={{ marginBottom: '16px' }}>
          Información de Empresa
        </Text>
        <Table2
          variant="specifications"
          title="Datos Corporativos"
          sections={companyInfoSections}
        />
      </div>
    </section>
  )
}
