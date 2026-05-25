import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Table, SearchBar, FormField, Select, Input, Button } from 'lib-components-react'
import { 
  selectAllUsers, 
  selectUsersLoading,
  fetchUsers,
  updateUserRole,
  createUser,
} from '../../../../store/slices/usersSlice'
import { Modal } from '../../../../components/Modal'
import '../../admin.css'
import './users.css'

const ROLES = [
  { value: 'admin', label: 'Administrador' },
  { value: 'b2c', label: 'Cliente' },
  { value: 'b2b', label: 'Empresa' },
]

const ROLE_LABELS = {
  admin: 'Administrador',
  b2c: 'Cliente',
  b2b: 'Empresa',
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

const EMPTY_FORM = {
  username: '',
  email: '',
  password: '',
  first_name: '',
  last_name: '',
  phone: '',
  role: 'b2c',
}

export function Users() {
  const dispatch = useDispatch()
  const users = useSelector(selectAllUsers)
  const loading = useSelector(selectUsersLoading)
  const [query, setQuery] = useState('')
  const [mode, setMode] = useState(null) // 'edit' | 'create'
  const [selectedUser, setSelectedUser] = useState(null)
  const [newRole, setNewRole] = useState('b2c')
  const [form, setForm] = useState(EMPTY_FORM)

  useEffect(() => {
    dispatch(fetchUsers())
  }, [dispatch])

  const filteredUsers = users.filter((user) => {
    const term = query.toLowerCase()
    const fullName = `${user.first_name} ${user.last_name}`.toLowerCase()
    return (
      fullName.includes(term) ||
      user.email.toLowerCase().includes(term) ||
      user.username?.toLowerCase().includes(term) ||
      ROLE_LABELS[user.role]?.toLowerCase().includes(term)
    )
  })

  const openEditor = (user) => {
    setSelectedUser(user)
    setNewRole(user.role)
    setMode('edit')
  }

  const openCreate = () => {
    setForm(EMPTY_FORM)
    setMode('create')
  }

  const handleSaveRole = async () => {
    if (selectedUser) {
      try {
        await dispatch(updateUserRole({ userId: selectedUser.id, role: newRole })).unwrap()
        setMode(null)
        setSelectedUser(null)
      } catch (error) {
        alert('Error al actualizar el rol')
      }
    }
  }

  const handleCreateUser = async () => {
    if (!form.username || !form.email || !form.password || !form.first_name || !form.last_name || !form.phone) {
      alert('Completa todos los campos')
      return
    }

    try {
      await dispatch(createUser(form)).unwrap()
      setMode(null)
      setForm(EMPTY_FORM)
    } catch (error) {
      alert('Error al crear usuario: ' + (error.message || 'Intenta nuevamente'))
    }
  }

  const setField = (field) => (event) => 
    setForm((previous) => ({ ...previous, [field]: event.target.value }))

  return (
    <section className="admin-module" aria-labelledby="users-title">
      <header className="admin-module__header">
        <div className="admin-module__titles">
          <p className="admin-module__eyebrow">Administración</p>
          <h1 id="users-title" className="admin-module__title">Usuarios</h1>
        </div>
        <div className="admin-module__actions">
          <SearchBar 
            query={query} 
            onQueryChange={setQuery} 
            onSearch={() => {}} 
            placeholder="Buscar usuarios…" 
            buttonText="Buscar" 
          />
          <Button variant="primary" onClick={openCreate}>Nuevo Usuario</Button>
        </div>
      </header>

      {loading && <p>Cargando usuarios...</p>}

      <Table
        data={filteredUsers}
        columns={[
          { 
            key: 'name', 
            header: 'NOMBRE',
            render: (row) => `${row.first_name} ${row.last_name}`
          },
          { key: 'email', header: 'CORREO' },
          { key: 'username', header: 'USUARIO' },
          { 
            key: 'role', 
            header: 'ROL',
            render: (row) => {
              const roleColors = {
                'admin': { background: '#dbeafe', color: '#1e40af' },
                'b2b': { background: '#fef3c7', color: '#b45309' },
                'b2c': { background: '#f3f4f6', color: '#6b7280' },
              }
              const style = roleColors[row.role] || roleColors['b2c']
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
                  ● {ROLE_LABELS[row.role] || row.role}
                </span>
              )
            }
          },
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
                onClick={() => openEditor(row)}
                title="Cambiar rol"
              >
                <EditIcon />
              </button>
            ),
          },
        ]}
        keyField="id"
        emptyMessage="No hay usuarios registrados."
        itemsPerPage={10}
      />

      {/* Modal para editar rol */}
      {mode === 'edit' && selectedUser && (
        <Modal 
          title={`Editar rol de ${selectedUser.first_name} ${selectedUser.last_name}`} 
          onClose={() => setMode(null)} 
          onConfirm={handleSaveRole} 
          confirmLabel="Actualizar rol"
        >
          <FormField label="Rol" name="role">
            <Select value={newRole} onChange={(event) => setNewRole(event.target.value)}>
              {ROLES.map((role) => (
                <option key={role.value} value={role.value}>{role.label}</option>
              ))}
            </Select>
          </FormField>
        </Modal>
      )}

      {/* Modal para crear usuario */}
      {mode === 'create' && (
        <Modal 
          title="Crear Nuevo Usuario" 
          onClose={() => setMode(null)} 
          onConfirm={handleCreateUser} 
          confirmLabel="Crear Usuario"
        >
          <FormField label="Nombre de Usuario" name="username">
            <Input 
              type="text" 
              value={form.username} 
              onChange={setField('username')} 
              placeholder="usuario123"
              minLength={3}
            />
          </FormField>

          <FormField label="Correo Electrónico" name="email">
            <Input 
              type="email" 
              value={form.email} 
              onChange={setField('email')} 
              placeholder="usuario@ejemplo.com"
            />
          </FormField>

          <FormField label="Contraseña" name="password">
            <Input 
              type="password" 
              value={form.password} 
              onChange={setField('password')} 
              placeholder="Mínimo 8 caracteres"
              minLength={8}
            />
          </FormField>

          <FormField label="Nombre" name="first_name">
            <Input 
              type="text" 
              value={form.first_name} 
              onChange={setField('first_name')} 
              placeholder="Juan"
            />
          </FormField>

          <FormField label="Apellido" name="last_name">
            <Input 
              type="text" 
              value={form.last_name} 
              onChange={setField('last_name')} 
              placeholder="Pérez"
            />
          </FormField>

          <FormField label="Teléfono" name="phone">
            <Input 
              type="tel" 
              value={form.phone} 
              onChange={setField('phone')} 
              placeholder="+50212345678"
            />
          </FormField>

          <FormField label="Rol" name="role">
            <Select value={form.role} onChange={setField('role')}>
              {ROLES.map((role) => (
                <option key={role.value} value={role.value}>{role.label}</option>
              ))}
            </Select>
          </FormField>
        </Modal>
      )}
    </section>
  )
}
