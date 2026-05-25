import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import { Text, Button } from 'lib-components-react'
import { selectAllOrders } from '../../../../store/slices/ordersSlice'
import { selectAllUsers } from '../../../../store/slices/usersSlice'
import { apiService } from '../../../../services/APIService'
import '../../admin.css'
import './integration.css'

export function Integration() {
  const orders = useSelector(selectAllOrders)
  const users = useSelector(selectAllUsers)

  const stats = useMemo(() => [
    { label: 'Conexiones activas', value: 7 },
    { label: 'Pedidos sincronizados', value: orders.length },
    { label: 'Usuarios conectados', value: users.length },
    { label: 'Integraciones configuradas', value: 3 },
  ], [orders.length, users.length])

  const handleIntegrateProducts = async () => {
    try {
      const response = await apiService.post('/core/api/v1/integrate/products/', {
        limit: 100,
        offset: 0
      })
      
      alert(`Integración exitosa:\n- Creados: ${response.created}\n- Actualizados: ${response.updated}\n- Total en Odoo: ${response.total}`)
    } catch (error) {
      alert(`Error al integrar productos: ${error.message}`)
    }
  }

  return (
    <section className="admin-module" aria-labelledby="integration-title">


      <div className="integration__actions">
        <h2 className="integration__section-title">Integración con Odoo</h2>
        <p className="integration__description">
          Sincroniza productos desde Odoo a la base de datos local. Esta acción importará todos los productos disponibles en Odoo.
        </p>
        <Button variant="primary" onClick={handleIntegrateProducts}>
          Integrar Productos desde Odoo
        </Button>
      </div>

    </section>
  )
}
