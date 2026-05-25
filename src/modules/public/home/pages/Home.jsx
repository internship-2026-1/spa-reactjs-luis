import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { Button, Text, InfoCard } from 'lib-components-react'
import { ProductCard } from '../../../../components/ProductCard/ProductCard'
import { addToCart } from '../../../../services/CartService'
import { fetchHomeProducts, selectFilteredProducts, selectActiveCategory, setActiveCategory, selectHomeLoading } from '../../../../store/slices/homeSlice'
import { selectCategories, getCategoriesApi } from '../../../../store/slices/categoriesSlice'
import mainRtxImage from '../../../../assets/images/main-rtx.png'
import validacionIcon from '../../../../assets/icons/validacion.svg'
import rendimientoIcon from '../../../../assets/icons/rendimiento.svg'
import soporteIcon from '../../../../assets/icons/soporte.svg'
import './home.css'

export function Home() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const products = useSelector(selectFilteredProducts)
  const categories = useSelector(selectCategories)
  const activeCategory = useSelector(selectActiveCategory)
  const loading = useSelector(selectHomeLoading)

  useEffect(() => {
    dispatch(fetchHomeProducts())
    dispatch(getCategoriesApi())
  }, [dispatch])

  // Crear lista de categorías con "Todos" al inicio
  const categoryList = [
    { id: 'Todos', name: 'Todos' },
    ...categories
  ]

  const handleAddToCart = (product) => {
    addToCart(product)
  }

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`)
  }

  return (
    <div className="home-page">
      {/* ── Hero Section ── */}
      <section className="home-page__hero">
        <div className="home-page__hero-content">
          <div className="home-page__badge">NUEVO</div>
          <h1 className="home-page__hero-title">Ingeniería al Límite.</h1>
          <p className="home-page__hero-description">
            Presentamos la nueva serie de procesadores y GPUs optimizados para
            estaciones de trabajo de alto rendimiento.
          </p>
          <Button
            variant="primary"
            size="lg"
            onClick={() => dispatch(setActiveCategory('Todos'))}
            className="home-page__hero-btn"
          >
            ➜ EXPLORAR CATÁLOGO
          </Button>
        </div>

        <div className="home-page__hero-visual">
          <div className="home-page__visual-box">
            <img
              src={mainRtxImage}
              alt="RTX Graphics Card"
              className="home-page__hero-image"
            />
          </div>
        </div>
      </section>

      {/* ── Categorías ── */}
      <section className="home-page__categories">
        <div className="home-page__container">
          {categoryList.map((cat) => (
            <button
              key={cat.id}
              className={`home-page__category-btn ${
                activeCategory === cat.id ? 'active' : ''
              }`}
              onClick={() => dispatch(setActiveCategory(cat.id))}
            >
              {cat.name}
            </button>
          ))}
          <div className="home-page__sort">
            Ordenar por: <span>Más recientes</span>
          </div>
        </div>
      </section>

      {/* ── Productos Grid ── */}
      <section className="home-page__products">
        <div className="home-page__container">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
              Cargando productos...
            </div>
          ) : products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
              No hay productos disponibles
            </div>
          ) : (
            <div className="home-page__grid">
              {products.map((product) => {
                const inStock = Number(product.raw?.stock ?? 0) > 0
                return (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.title}
                    category={product.badge}
                    price={product.price}
                    badge={inStock ? 'DISPONIBLE' : 'AGOTADO'}
                    image={product.image}
                    specs={[
                      { label: 'SKU', value: product.raw?.sku || '' },
                      { label: 'Stock', value: String(product.raw?.stock ?? 0) },
                      { label: 'Estado', value: product.raw?.is_active ? 'Activo' : 'Inactivo' },
                    ]}
                    onAddToCart={inStock ? () => handleAddToCart(product) : undefined}
                    disabled={!inStock}
                    onTitleClick={() => handleProductClick(product.id)}
                  />
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── Features Section ── */}
      <section className="home-page__features-section">
        <div className="home-page__container">
          <h2 className="home-page__features-title">¿Por qué elegir TECHSPEC?</h2>
          <div className="home-page__features">
            <InfoCard
              icon={<img src={validacionIcon} alt="Validación" className="home-page__info-icon" />}
              title="Validación de Fábrica"
              description="Cada componente pasa por un riguroso test de estrés de 48 horas antes de ser enviado, asegurando el máximo tiempo de actividad."
            />
            <InfoCard
              icon={<img src={rendimientoIcon} alt="Rendimiento" className="home-page__info-icon" />}
              title="Rendimiento Optimizado"
              description="Nuestros componentes están diseñados para operar en los límites térmicos más exigentes sin pérdida de frecuencia."
            />
            <InfoCard
              icon={<img src={soporteIcon} alt="Soporte" className="home-page__info-icon" />}
              title="Soporte Prioritario"
              description="Acceso directo a ingenieros de hardware para resolución de problemas complejos y optimización de flujos de trabajo."
            />
          </div>
        </div>
      </section>
    </div>
  )
}
