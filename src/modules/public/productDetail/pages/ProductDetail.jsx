import { useParams, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { Button, Text } from 'lib-components-react'
import { selectProductById } from '../../../../store/slices/productDetailSlice'
import { addItem } from '../../../../store/slices/cartSlice'
import '../productDetail.css'

function formatStars(rating) {
  const full = Math.round(rating)
  return '★'.repeat(full) + '☆'.repeat(5 - full)
}

export function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const product = useSelector(selectProductById(id))

  if (!product) {
    return (
      <div className="product-detail product-detail--not-found">
        <Text variant="HeadlineMedium">Producto no encontrado</Text>
        <Button variant="secondary" onClick={() => navigate('/home')}>
          Volver al catálogo
        </Button>
      </div>
    )
  }

  return (
    <div className="product-detail">
      <div className="product-detail__hero">
        <img className="product-detail__image" src={product.image} alt={product.title} />
        <div className="product-detail__info">
          <span className="product-detail__badge">{product.gama}</span>
          <Text variant="HeadlineLarge">{product.title}</Text>
          <div className="product-detail__rating">
            {formatStars(product.rating)}
            <span>{product.rating} · {product.reviews} reseñas</span>
          </div>
          <p className="product-detail__description">{product.description}</p>
          <div className="product-detail__actions">
            <Button
              variant="primary"
              onClick={() => dispatch(addItem({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                tags: product.specsHighlights.slice(0, 2),
              }))}
            >
              Añadir al carrito
            </Button>
            <Button variant="secondary" onClick={() => navigate('/cart')}>
              Ver carrito
            </Button>
          </div>
        </div>
      </div>

      <section className="product-detail__specs">
        <Text variant="HeadlineMedium">Puntos clave</Text>
        <ul>
          {product.specsHighlights.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}
