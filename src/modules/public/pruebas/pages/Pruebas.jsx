import React, { useState } from 'react'
import {
  Input,
  Button,
  FormField,
  Textarea,
  Select,
  Card,
  CardGrid,
  PromoCard,
  InfoCard,
  Text,
  RadioButton,
  Table,
  Table2,
  Sumador,
  SearchBar,
} from 'lib'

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

export default function Pruebas() {
  const [value, setValue] = useState('')
  const [cantidad, setCantidad] = useState(1)
  const [emailValue, setEmailValue] = useState('')
  const [phoneValue, setPhoneValue] = useState('')
  const [nameValue, setNameValue] = useState('')
  const [passValue, setPassValue] = useState('')
  const [ageValue, setAgeValue] = useState('')
  const [error, setError] = useState(null)
  const [nameError, setNameError] = useState(null)
  const [emailError, setEmailError] = useState(null)
  const [phoneError, setPhoneError] = useState(null)
  const [passError, setPassError] = useState(null)
  const [ageError, setAgeError] = useState(null)

  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [searchLoading, setSearchLoading] = useState(false)
  const [searchError, setSearchError] = useState(null)

  const handlerValue = (value) => {
    console.log(value)
  }

  async function handleDemoSearch() {
    const normalizedQuery = searchQuery.trim().toLowerCase()

    setSearchError(null)

    if (!normalizedQuery) {
      setSearchResults([])
      return
    }

    try {
      setSearchLoading(true)

      const response = await fetch('https://fakestoreapi.com/products')

      if (!response.ok) {
        throw new Error('La API no respondio correctamente.')
      }

      const products = await response.json()

      setSearchResults(
        products
          .filter((item) => {
            return [item.title, item.description].some((field) =>
              field.toLowerCase().includes(normalizedQuery),
            )
          })
          .map((item) => ({
            id: item.id,
            title: item.title,
            description: item.description,
          })),
      )
    } catch (searchRequestError) {
      setSearchResults([])
      setSearchError(
        searchRequestError instanceof Error
          ? searchRequestError.message
          : 'Ocurrio un error inesperado.',
      )
    } finally {
      setSearchLoading(false)
    }
  }

  const data = [
    {
      id: 1,
      name: 'RTX 4090 OC Edition',
      category: 'GPU',
      sku: 'RTX4090OC',
      stock: 12,
      price: 1849,
      status: 'Activo',
      isActive: true,
    },
    {
      id: 2,
      name: 'AMD Ryzen 9 7950X',
      category: 'CPU',
      sku: 'RYZ7950X',
      stock: 4,
      price: 599,
      status: 'Stock Bajo',
      isActive: false,
    },
    {
      id: 3,
      name: 'Intel Core I7-13700K',
      category: 'CPU',
      sku: 'I713700K',
      stock: 10,
      price: 699,
      status: 'Descontinuado',
      isActive: false,
    },
  ]

  const columns = [
    { key: 'name', header: 'PRODUCTO' },
    { key: 'category', header: 'CATEGORÍA' },
    { key: 'sku', header: 'SKU' },
    { key: 'stock', header: 'STOCK' },
    {
      key: 'price',
      header: 'PRECIO',
      render: (row) => `Q${row.price}`,
    },
    {
      key: 'status',
      header: 'ESTADO',
      render: (row) => (
        <span
          style={{
            color:
              row.status === 'Activo'
                ? 'green'
                : row.status === 'Stock Bajo'
                ? 'red'
                : 'gray',
          }}
        >
          ● {row.status}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'ACCIONES',
      render: (row) => {
        const isDisabled = !row.isActive

        return (
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              style={{
                border: '1px solid #d1d5db',
                borderRadius: 8,
                padding: 8,
                background: isDisabled ? '#f3f4f6' : '#fff',
                cursor: isDisabled ? 'not-allowed' : 'pointer',
              }}
              disabled={isDisabled}
              onClick={() => {
                if (isDisabled) return
                alert(`Producto editado: ${row.name}`)
              }}
            >
              <EditIcon />
            </button>
            <button
              style={{
                border: '1px solid #d1d5db',
                borderRadius: 8,
                padding: 8,
                background: isDisabled ? '#f3f4f6' : '#fff',
                cursor: isDisabled ? 'not-allowed' : 'pointer',
              }}
              disabled={isDisabled}
              onClick={() => {
                if (isDisabled) return
                alert(`Producto eliminado: ${row.name}`)
              }}
            >
              <DeleteIcon />
            </button>
          </div>
        )
      },
    },
  ]

  return (
    <main style={{ padding: 24, display: 'grid', gap: 40 }}>
      <section>
        <h1>Pruebas de componentes</h1>
        <p>Demo de componentes importados desde <code>lib</code> para pruebas.</p>
      </section>

      <section>
        <h2>Button</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
          <Button variant="primary" onClick={() => console.log('Primary Click')}>
            Primario
          </Button>
          <Button variant="secondary" onClick={() => console.log('Secondary Click')}>
            Secundario
          </Button>
          <Button variant="tertiary" onClick={() => console.log('Tertiary Click')}>
            Terciario
          </Button>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
          <Button size="sm" variant="primary">
            Small
          </Button>
          <Button size="md" variant="primary">
            Medium
          </Button>
          <Button size="lg" variant="primary">
            Large
          </Button>
          <div style={{ width: 220 }}>
            <Button size="full" variant="secondary">
              Full Width Button
            </Button>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <Button variant="primary" iconName="Bolt">
            Con Rayo
          </Button>
          <Button variant="secondary" iconName="NewItem">
            Nuevo Item
          </Button>
          <Button variant="tertiary" iconName="Arrow">
            Siguiente
          </Button>
          <Button variant="secondary" iconName="Cart">
            Carrito
          </Button>
        </div>
        <div style={{ marginTop: 16 }}>
          <Button
            variant="primary"
            iconName="Email"
            onClick={() => alert('¡Correo enviado con éxito!')}
          >
            Enviar Correo
          </Button>
        </div>
      </section>

      <section>
        <h2>Input</h2>
        <div style={{ display: 'grid', gap: 24 }}>
          <FormField label="Name" name="user-name" error={nameError}>
            <Input
              name="user-name"
              placeholder="Enter your name"
              error={nameError}
              changeValue={(v) => {
                setNameValue(v || '')
                setNameError(v?.trim() ? null : 'Este campo es requerido')
                handlerValue(v)
              }}
            />
          </FormField>

          <FormField label="Phone number" name="user-phone-number" error={phoneError}>
            <Input
              name="user-phone-number"
              type="tel"
              placeholder="+502 0000-0000"
              value={phoneValue}
              error={phoneError}
              changeValue={(v) => {
                setPhoneValue(v || '')
                if (!v) setPhoneError('Este campo es requerido')
                else if (v.length < 8) setPhoneError('Debe tener al menos 8 digitos')
                else if (!/^\+?[\d\s-]+$/.test(v)) setPhoneError('Formato no valido')
                else setPhoneError(null)
                handlerValue(v)
              }}
            />
          </FormField>

          <FormField label="Age" name="user-age" error={ageError}>
            <Input
              name="user-age"
              type="number"
              placeholder="0"
              error={ageError}
              changeValue={(v) => {
                if (!v || v.trim() === '') {
                  setAgeError('Este campo es requerido')
                } else if (Number(v) < 0) {
                  setAgeError('La edad debe ser un número positivo')
                } else {
                  setAgeError(null)
                }
                handlerValue(v)
              }}
            />
          </FormField>

          <FormField label="Disabled example" name="disabled-input">
            <Input
              name="disabled-input"
              disabled
              placeholder="You cannot type here"
              changeValue={handlerValue}
            />
          </FormField>

          <FormField label="Email" name="user-email" error={emailError}>
            <Input
              name="user-email"
              type="email"
              value={emailValue}
              error={emailError}
              placeholder="example@mail.com"
              changeValue={(v) => {
                setEmailValue(v || '')
                if (!v || v.trim() === '') {
                  setEmailError('Este campo es requerido')
                } else if (!v.includes('@')) {
                  setEmailError('Email invalido')
                } else {
                  setEmailError(null)
                }
                handlerValue(v)
              }}
            />
          </FormField>

          <div style={{ display: 'grid', gap: 12 }}>
            <FormField label="Validation Example" name="error-input" error={error}>
              <Input
                name="user-name"
                error={error}
                placeholder="Press the button"
                changeValue={handlerValue}
              />
            </FormField>
            <Button onClick={() => setError(error ? null : 'Este campo es requerido')}>
              Toggle Error
            </Button>
          </div>

          <FormField label="Password" name="user-password" error={passError}>
            <Input
              name="user-password"
              type="password"
              placeholder="Enter your password"
              error={passError}
              changeValue={(v) => {
                if (!v || v.trim() === '') {
                  setPassError('Este campo es requerido')
                } else if (v && v.length < 8) {
                  setPassError('Contraseña muy corta')
                } else {
                  setPassError(null)
                }
                handlerValue(v)
              }}
            />
          </FormField>
          <Button onClick={() => alert('Login attempted')}>Login</Button>
        </div>
      </section>

      <section>
        <h2>Textarea</h2>
        <div style={{ display: 'grid', gap: 16 }}>
          <FormField label="About">
            <Textarea />
          </FormField>
          <FormField label="Disabled">
            <Textarea disabled />
          </FormField>
        </div>
      </section>

      <section>
        <h2>Select</h2>
        <div style={{ display: 'grid', gap: 16 }}>
          <FormField label="Role">
            <Select>
              <option value="">Select a role</option>
              <option value="dev">Developer</option>
              <option value="pm">Product Manager</option>
            </Select>
          </FormField>
          <FormField label="Disabled">
            <Select disabled>
              <option>Disabled</option>
            </Select>
          </FormField>
        </div>
      </section>

      <section>
        <h2>RadioButton</h2>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <RadioButton
            value="std"
            checked={value === 'std'}
            onChange={(e) => setValue(e.target.value)}
          />
          <RadioButton
            value="exp"
            checked={value === 'exp'}
            onChange={(e) => setValue(e.target.value)}
          />
        </div>
      </section>

      <section>
        <h2>Cards</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 20,
            alignItems: 'start',
          }}
        >
          <Card
            image="https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800&h=500&fit=crop"
            imageAlt="PC Gaming"
            title="Horizon Alpha X"
            description="Workstation de alto rendimiento para renderizado 3D y simulaciones."
            badge="NUEVO"
            tags={['64GB RAM', 'RTX 4090']}
            footer={<Button>DETALLES</Button>}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <PromoCard
              title="Promoción"
              description="Descuento del 15% en componentes seleccionados este mes."
              backgroundColor="#0056C3"
            />
            <InfoCard
              icon={
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0056C3"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              }
              title="Soporte Técnico 24/7"
              description="Asistencia experta para tu configuración."
            />
          </div>
        </div>
      </section>

      <section>
        <h2>Typography</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ background: '#fff', padding: 16, borderRadius: 12 }}>
            <Text variant="DisplayLarge">Ingeniería de Precisión</Text>
          </div>
          <div style={{ background: '#fff', padding: 16, borderRadius: 12 }}>
            <Text variant="HeadlineLarge">Rendimiento sin límites</Text>
          </div>
          <div style={{ background: '#fff', padding: 16, borderRadius: 12 }}>
            <Text variant="HeadlineMedium">Especificaciones Técnicas</Text>
          </div>
          <div style={{ background: '#fff', padding: 16, borderRadius: 12 }}>
            <Text variant="BodyLarge">
              Diseñado para entusiastas y profesionales que valoran la calidad de construcción y los detalles técnicos.
            </Text>
          </div>
          <div style={{ background: '#fff', padding: 16, borderRadius: 12 }}>
            <Text variant="LabelLarge">CONFIGURAR AHORA</Text>
          </div>
        </div>
      </section>

      <section>
        <h2>Sumador</h2>
        <Sumador value={cantidad} onChange={setCantidad} min={1} max={10} />
      </section>

      <section>
        <h2>SearchBar</h2>
        <div style={{ display: 'grid', gap: 16, maxWidth: 640 }}>
          <SearchBar
            query={searchQuery}
            placeholder="Buscar producto en Fake Store API"
            buttonText={searchLoading ? 'Buscando...' : 'Buscar'}
            onQueryChange={setSearchQuery}
            onSearch={() => {
              void handleDemoSearch()
            }}
          />

          {searchResults.length === 0 ? (
            <p style={{ color: '#6b7280' }}>No hay resultados todavia.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, border: '1px solid #eef1f4', borderRadius: 12, overflow: 'hidden' }}>
              {searchResults.map((item) => (
                <li key={item.id} style={{ padding: 12, borderBottom: '1px solid #eef1f4' }}>
                  <strong>{item.title}</strong>
                  <div>{item.description}</div>
                </li>
              ))}
            </ul>
          )}
          {searchError && <p style={{ color: '#b91c1c' }}>{searchError}</p>}
        </div>
      </section>

      <section>
        <h2>Table</h2>
        <Table data={data} columns={columns} itemsPerPage={2} />
      </section>

      <section>
        <h2>Table2</h2>
        <Table2
          variant="progress"
          title="Especificaciones Técnicas"
          columns={[
            { header: 'Componente', accessor: 'componente' },
            { header: 'Especificación', accessor: 'especificacion' },
            { header: 'Estado', accessor: 'estado', type: 'progress' },
          ]}
          rows={[
            { id: 'procesador', componente: 'Procesador', especificacion: 'AMD Ryzen 9 7950X', estado: 85 },
            { id: 'memoria', componente: 'Memoria', especificacion: '128GB DDR5 6000MHz', estado: 60 },
            { id: 'almacenamiento', componente: 'Almacenamiento', especificacion: '2TB NVMe Gen5 SSD', estado: 45 },
          ]}
        />

        <Table2
          variant="specifications"
          title="Especificaciones Técnicas"
          sections={[
            {
              title: 'Rendimiento',
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="14" rx="1" />
                  <path d="M8 21h8" />
                  <path d="M12 18v3" />
                </svg>
              ),
              rows: [
                { label: 'Procesador', value: 'Intel Core i9-14900HX (24 núcleos, 5.8 GHz Turbo)' },
                { label: 'Memoria RAM', value: '64 GB DDR5-5600MHz Dual Channel' },
                { label: 'Gráficos', value: 'NVIDIA GeForce RTX 4090 (16GB GDDR6X, 175W TGP)' },
                { label: 'Almacenamiento', value: '2 TB NVMe PCIe Gen4 M.2 SSD' },
              ],
            },
            {
              title: 'Pantalla y Chasis',
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="4" y="5" width="16" height="12" rx="1" />
                  <path d="M8 21h8" />
                  <path d="M12 17v4" />
                </svg>
              ),
              rows: [
                { label: 'Panel', value: '16" 4K OLED, 100% DCI-P3, HDR1000, 120Hz' },
                { label: 'Material', value: 'Aluminio aeroespacial fresado CNC' },
                { label: 'Peso', value: '2.1 kg (4.6 lbs)' },
                { label: 'Batería', value: '99.9 Wh (Máximo legal para vuelos)' },
              ],
            },
          ]}
        />

        <Table2
          variant="simple"
          title="Especificaciones Técnicas"
          rows={[
            { label: 'Gráficos', value: 'RTX 4070 8GB GDDR6' },
            { label: 'Batería', value: '99.9 Wh (12 horas)' },
            { label: 'Peso', value: '1.85 kg' },
            { label: 'S.O.', value: 'Windows 11 Pro' },
          ]}
        />
      </section>
    </main>
  )
}
