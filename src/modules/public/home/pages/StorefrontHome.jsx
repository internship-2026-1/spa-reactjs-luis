import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { Button, Text } from 'lib-components-react'
import {
  selectFilteredProducts,
  selectActiveCategory,
  setActiveCategory,
} from '../../../../store/slices/homeSlice'
import { addItem } from '../../../../store/slices/cartSlice'
import './home.css'

export function StorefrontHome() {
  const dispatch = useDispatch()
  const products = useSelector(selectFilteredProducts)
  const activeCategory = useSelector(selectActiveCategory)

  const categories = ['Todos', ...new Set(products.map((product) => product.category))]

  return (
    <div className="storefront-home">
      <header className="storefront-home__hero">
        <div>
          <Text variant="HeadlineLarge">TECHSPEC · Catálogo de Componentes</Text>
          <p className="storefront-home__subtitle">
            Explora los últimos productos, descubre componentes de alto rendimiento y añade al carrito en un clic.
          </p>
        </div>
      </header>

      <div className="storefront-home__filters">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`storefront-home__filter${activeCategory === category ? ' storefront-home__filter--active' : ''}`}
            onClick={() => dispatch(setActiveCategory(category))}
          >
            {category}
          </button>
        ))}
      </div>

      <section className="storefront-home__grid">
        {products.map((product) => (
          <article key={product.id} className="storefront-home__card">
            <img src={product.image} alt={product.title} className="storefront-home__image" />
            <div className="storefront-home__content">
              <span className="storefront-home__badge">{product.badge}</span>
              <Text variant="HeadlineSmall">{product.title}</Text>
              <p className="storefront-home__description">{product.description}</p>
              <div className="storefront-home__footer">
                <span className="storefront-home__price">{product.price}</span>
                <div className="storefront-home__actions">
                  <Link to={`/product/${product.id}`} className="storefront-home__link">
                    Detalles
                  </Link>
                  <Button
                    variant="primary"
                    size="small"
                    onClick={() => dispatch(addItem({
                      id: product.id,
                      title: product.title,
                      price: product.price,
                      image: product.image,
                      tags: product.tags,
                    }))}
                  >
                    Añadir
                  </Button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
