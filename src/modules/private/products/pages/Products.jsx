import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Table, FormField, Input, Select, SearchBar, Button } from 'lib-components-react'
import { selectProducts, updateProductAsync, fetchProducts } from '../../../../store/slices/productsSlice'
import { selectCategories, getCategoriesApi } from '../../../../store/slices/categoriesSlice'
import { Modal } from '../../../../components/Modal'
import '../../admin.css'
import './products.css'

const EMPTY_FORM = { name: '', price: '', catalog_id: '', status: 'Activo' }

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

export function Products() {
  const dispatch = useDispatch()
  const products = useSelector(selectProducts)
  const categories = useSelector(selectCategories)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [query, setQuery] = useState('')

  useEffect(() => {
    dispatch(fetchProducts())
    dispatch(getCategoriesApi())
  }, [dispatch])

  const filtered = products.filter((product) => {
    const q = query.toLowerCase()
    const catalogName = categories.find(c => c.id === product.catalog_id)?.name || ''
    return (
      product.name.toLowerCase().includes(q) ||
      catalogName.toLowerCase().includes(q) ||
      product.status.toLowerCase().includes(q)
    )
  })

  const openEdit = (product) => {
    setEditing(product)
    setForm({
      name: product.name || '',
      price: product.price || 0,
      catalog_id: product.catalog_id || '',
      status: product.status || 'Activo',
    })
  }

  const handleSave = async () => {
    if (editing) {
      try {
        await dispatch(
          updateProductAsync({
            id: editing.id,
            productData: {
              name: form.name,
              base_price: parseFloat(form.price),
              catalog_id: form.catalog_id,
              status: form.status,
            },
          }),
        ).unwrap()
        
        // Recargar productos para obtener los datos actualizados
        dispatch(fetchProducts())
        setEditing(null)
      } catch (error) {
        alert(`Error al actualizar el producto: ${error}`)
      }
    }
  }

  const setField = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }))

  return (
    <section className="admin-module" aria-labelledby="products-title">
      <header className="admin-module__header">
        <div className="admin-module__titles">
          <p className="admin-module__eyebrow">Administración</p>
          <h1 id="products-title" className="admin-module__title">Productos</h1>
        </div>
        <div className="admin-module__actions">
          <SearchBar query={query} onQueryChange={setQuery} onSearch={() => {}} placeholder="Buscar…" buttonText="Buscar" />
        </div>
      </header>

      <Table
        data={filtered}
        columns={[
          { key: 'name', header: 'PRODUCTO' },
          { key: 'sku', header: 'SKU' },
          { 
            key: 'catalog', 
            header: 'CATÁLOGO',
            render: (row) => {
              const catalog = categories.find(c => c.id === row.catalog_id)
              return catalog ? catalog.name : '-'
            }
          },
          {
            key: 'price',
            header: 'PRECIO',
            render: (row) => `Q${Number(row.price || 0).toFixed(2)}`,
          },
          { key: 'stock', header: 'STOCK' },
          {
            key: 'status',
            header: 'ESTADO',
            render: (row) => {
              const statusColors = {
                'Activo': { background: '#dcfce7', color: '#15803d' },
                'Inactivo': { background: '#f3f4f6', color: '#6b7280' },
                'Agotado': { background: '#fee2e2', color: '#dc2626' },
              }
              const style = statusColors[row.status] || statusColors['Inactivo']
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
                  ● {row.status}
                </span>
              )
            },
          },
          {
            key: 'actions',
            header: 'ACCIONES',
            render: (row) => {
              return (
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
                  onClick={() => openEdit(row)}
                  title="Editar producto"
                >
                  <EditIcon />
                </button>
              )
            },
          },
        ]}
        keyField="id"
        emptyMessage="No hay productos."
        itemsPerPage={10}
      />

      {editing && (
        <Modal title={`Editar: ${editing.name}`} onClose={() => setEditing(null)} onConfirm={handleSave} confirmLabel="Guardar Cambios">
          <div style={{ display: 'grid', gap: 20 }}>
            <FormField label="Nombre del Producto" name="product-name">
              <Input
                name="product-name"
                value={form.name}
                onChange={setField('name')}
                placeholder="Nombre del producto"
              />
            </FormField>

            <FormField label="SKU" name="product-sku">
              <Input
                name="product-sku"
                value={editing.sku}
                disabled
                placeholder="SKU (solo lectura)"
              />
            </FormField>

            <FormField label="Precio (Q)" name="price">
              <Input
                type="number"
                name="price"
                value={form.price}
                onChange={setField('price')}
                placeholder="Precio del producto"
                step="0.01"
                min="0"
              />
            </FormField>

            <FormField label="Catálogo" name="catalog">
              <Select value={form.catalog_id} onChange={setField('catalog_id')}>
                <option value="">Sin catálogo</option>
                {categories.map((catalog) => (
                  <option key={catalog.id} value={catalog.id}>{catalog.name}</option>
                ))}
              </Select>
            </FormField>

            <FormField label="Stock" name="stock">
              <Input
                type="text"
                name="stock"
                value={`${editing.stock} unidades`}
                disabled
                placeholder="Stock (solo lectura)"
              />
            </FormField>

            <FormField label="Estado" name="status">
              <Select value={form.status} onChange={setField('status')}>
                <option value="Activo">Activo</option>
                <option value="Agotado">Agotado</option>
                <option value="Inactivo">Inactivo</option>
              </Select>
            </FormField>

            <div style={{ 
              padding: '12px', 
              background: '#eff6ff', 
              border: '1px solid #bfdbfe', 
              borderRadius: '8px',
              fontSize: '0.875rem',
              color: '#1e40af'
            }}>
              <strong>Nota:</strong> Los cambios en nombre y precio se sincronizarán automáticamente con Odoo.
            </div>
          </div>
        </Modal>
      )}
    </section>
  )
}
