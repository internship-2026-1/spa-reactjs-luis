import './ProductCard.css'

/**
 * ProductCard — custom component, no lib-components-react Text used here
 * to avoid invalid variant crashes. Uses plain semantic HTML.
 */
export function ProductCard({
  name,
  category,
  price,
  oldPrice,
  image,
  badge,
  specs = [],
  onAddToCart,
  onTitleClick,
  disabled = false,
}) {
  return (
    <article className="product-card">
      {/* Image */}
      <div className="product-card__image-wrap">
        {badge && <span className="product-card__badge">{badge}</span>}
        <img src={image} alt={name} className="product-card__image" />
      </div>

      {/* Body */}
      <div className="product-card__body">
        <span className="product-card__category">{category}</span>

        <button className="product-card__title-btn" onClick={onTitleClick}>
          <span className="product-card__title">{name}</span>
        </button>

        {/* Specs */}
        {specs.length > 0 && (
          <ul className="product-card__specs">
            {specs.map((s) => (
              <li key={s.label} className="product-card__spec-row">
                <span className="product-card__spec-label">{s.label}</span>
                <span className="product-card__spec-value">{s.value}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer: price + cart */}
      <div className="product-card__footer">
        <div className="product-card__price-wrap">
          {oldPrice && (
            <span className="product-card__old-price">{oldPrice}</span>
          )}
          <span className="product-card__price">{price}</span>
        </div>

        <button
          className={`product-card__cart-btn${disabled ? ' product-card__cart-btn--disabled' : ''}`}
          onClick={disabled ? undefined : onAddToCart}
          aria-label={disabled ? `${name} sin stock` : `Añadir ${name} al carrito`}
          title={disabled ? 'Sin stock disponible' : 'Añadir al carrito'}
          disabled={disabled}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM5.82 6H20a1 1 0 01.97 1.24l-1.75 7A1 1 0 0118.25 15H8.1a1 1 0 01-.98-.8L5.5 5H3a1 1 0 010-2h3.18a1 1 0 01.98.8L7.5 5l-1.68 1z"/>
          </svg>
        </button>
      </div>
    </article>
  )
}
