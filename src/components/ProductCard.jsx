import { Link } from 'react-router-dom'
import { useCommerce } from '../context/useCommerce'
import { getArtisan, formatPrice, imageUrl } from '../data/demoData'
import { ArrowIcon, HeartIcon } from './Icons'

export default function ProductCard({ product }) {
  const { favorites, toggleFavorite, addToCart } = useCommerce()
  const artisan = getArtisan(product.artisanId)
  const isFavorite = favorites.includes(product.id)

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link className="product-image-link" to={`/producto/${product.id}`} aria-label={`Ver ${product.name}`}>
          <img className="product-image" src={imageUrl(product.image)} alt={product.alt} loading="lazy" />
        </Link>
        <span className="product-tag">Demo · {product.tag}</span>
        <button
          type="button"
          className={`favorite-button${isFavorite ? ' is-favorite' : ''}`}
          onClick={() => toggleFavorite(product.id)}
          aria-label={isFavorite ? `Quitar ${product.name} de favoritos` : `Guardar ${product.name} en favoritos`}
          aria-pressed={isFavorite}
        >
          <HeartIcon filled={isFavorite} />
        </button>
        <button type="button" className="quick-add" onClick={() => addToCart(product)}>
          Añadir a mi bolsa <ArrowIcon />
        </button>
      </div>
      <div className="product-meta">
        <div>
          <p className="product-maker">Por {artisan?.name ?? 'Artesana ARTIVA'}</p>
          <h3><Link to={`/producto/${product.id}`}>{product.name}</Link></h3>
        </div>
        <span className="product-price">{formatPrice(product.price)}</span>
      </div>
    </article>
  )
}