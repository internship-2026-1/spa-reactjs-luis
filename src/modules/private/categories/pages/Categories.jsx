import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Table, Button, FormField, Input, Select, SearchBar } from 'lib-components-react'
import {
  selectCategories,
  getCategoriesApi,
  selectCategoriesMessage,
  createCategoryApi,
  deleteCategoryApi,
  updateCategory,
} from '../../../../store/slices/categoriesSlice'
import { Modal } from '../../../../components/Modal'
import '../../admin.css'
import './categories.css'

const EMPTY_FORM = { name: '', description: '', status: 'Activa' }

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

const DeleteIcon = () => (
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
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </svg>
)

export function Categories() {
  const dispatch = useDispatch()
  const categories = useSelector(selectCategories)
  const message = useSelector(selectCategoriesMessage)
  const [mode, setMode] = useState(null)
  const [selected, setSelected] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [query, setQuery] = useState('')

  const filtered = categories.filter((c) => {
    const q = query.toLowerCase()
    return (
      c.name.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.status.toLowerCase().includes(q)
    )
  })

  const openCreate = () => {
    setSelected(null)
    setForm(EMPTY_FORM)
    setMode('create')
  }

  const openEdit = (cat) => {
    setSelected(cat)
    setForm({ name: cat.name, description: cat.description, status: cat.status })
    setMode('edit')
  }

  const openDelete = (cat) => {
    setSelected(cat)
    setMode('delete')
  }

  const setField = (field) => (event) => setForm((previous) => ({ ...previous, [field]: event.target.value }))

  const handleSave = async () => {
    if (!form.name || !form.description) {
      alert('Completa el formulario antes de guardar.')
      return
    }

    if (mode === 'create') {
      try {
        await dispatch(createCategoryApi(form)).unwrap()
        setMode(null)
      } catch {
        alert('No se pudo crear la categoría.')
      }
    }

    if (mode === 'edit' && selected) {
      dispatch(updateCategory({ id: selected.id, ...form }))
      setMode(null)
    }
  }

  const handleDelete = async () => {
    if (selected) {
      try {
        await dispatch(deleteCategoryApi(selected.id)).unwrap()
        setMode(null)
      } catch {
        alert('No se pudo eliminar el catálogo.')
      }
    }
  }

  useEffect(() => {
    dispatch(getCategoriesApi())
  }, [dispatch])

  return (
    <section className="admin-module" aria-labelledby="categories-title">
      <header className="admin-module__header">
        <div className="admin-module__titles">
          <p className="admin-module__eyebrow">Administración</p>
          <h1 id="categories-title" className="admin-module__title">Catálogos</h1>
        </div>
        <div className="admin-module__actions">
          <SearchBar query={query} onQueryChange={setQuery} onSearch={() => {}} placeholder="Buscar…" buttonText="Buscar" />
          <Button variant="primary" onClick={openCreate}>Nuevo Catálogo</Button>
        </div>
      </header>

      {message && <div className="categories__message">{message}</div>}

      <Table data={filtered} columns={[
        { key: 'name', header: 'NOMBRE' },
        { key: 'description', header: 'DESCRIPCIÓN' },
        {
          key: 'status',
          header: 'ESTADO',
          render: (row) => {
            const statusColors = {
              'Activa': { background: '#dcfce7', color: '#15803d' },
              'Inactiva': { background: '#f3f4f6', color: '#6b7280' },
            }
            const style = statusColors[row.status] || statusColors['Inactiva']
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
          render: (row) => (
            <div style={{ display: 'flex', gap: '8px' }}>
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
                title="Editar categoría"
              >
                <EditIcon />
              </button>
              <button
                style={{
                  border: '1px solid #fecaca',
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
                  e.currentTarget.style.background = '#fee2e2'
                  e.currentTarget.style.borderColor = '#f87171'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#fff'
                  e.currentTarget.style.borderColor = '#fecaca'
                }}
                onClick={() => openDelete(row)}
                title="Eliminar categoría"
              >
                <DeleteIcon />
              </button>
            </div>
          ),
        },
      ]} keyField="id" emptyMessage="No hay categorías." itemsPerPage={10} />

      {(mode === 'create' || mode === 'edit') && (
        <Modal
          title={mode === 'create' ? 'Nueva categoría' : `Editar: ${selected?.name}`}
          onClose={() => setMode(null)}
          onConfirm={handleSave}
        >
          <FormField label="Nombre" name="name">
            <Input type="text" value={form.name} onChange={setField('name')} placeholder="Ej. Suplementos" />
          </FormField>
          <FormField label="Descripción" name="description">
            <Input type="text" value={form.description} onChange={setField('description')} placeholder="Descripción breve" />
          </FormField>
          <FormField label="Estado" name="status">
            <Select value={form.status} onChange={setField('status')}>
              <option value="Activa">Activa</option>
              <option value="Inactiva">Inactiva</option>
            </Select>
          </FormField>
        </Modal>
      )}

      {mode === 'delete' && selected && (
        <Modal title="Eliminar categoría" onClose={() => setMode(null)} onConfirm={handleDelete} confirmLabel="Eliminar">
          <p>¿Eliminar <strong>{selected.name}</strong>? Esta acción no se puede deshacer.</p>
        </Modal>
      )}
    </section>
  )
}
