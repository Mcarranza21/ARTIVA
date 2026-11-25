import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { ArrowIcon } from '../components/Icons'
import { useCommerce } from '../context/useCommerce'
import { categories, formatPrice, getArtisan, imageUrl, products } from '../data/demoData'

function ProductDetail({ product }) {
  const [selectedImage, setSelectedImage] = useState(product.image)
  const [added, setAdded] = useState(false)
  const { addToCart } = useCommerce()
  const artisan = getArtisan(product.artisanId)
  const categoryImage = categories.find((category) => category.name === product.category)?.image
  const gallery = [...new Set([product.image, categoryImage, 'photo-1452860606245-08befc0ff44b'].filter(Boolean))]
  const otherProducts = products.filter((item) => item.artisanId === product.artisanId && item.id !== product.id)

  function handleAdd() {
    addToCart(product)
    setAdded(true)
  }

  return (
    <section className="page-shell product-detail-page section-wrap">
      <nav className="breadcrumbs" aria-label="Ruta de navegación">
        <Link to="/">Inicio</Link><span>/</span><Link to="/catalogo">Catálogo</Link><span>/</span><span>{product.name}</span>
      </nav>
      <div className="product-detail-grid">
        <div className="detail-gallery">
          <div className="detail-main-image"><img src={imageUrl(selectedImage, 1200)} alt={`${product.alt}. Fotografía de demostración.`} /></div>
          <div className="detail-thumbnails" aria-label="Fotografías ilustrativas de demostración">
            {gallery.map((image, index) => (
              <button type="button" className={selectedImage === image ? 'is-selected' : ''} key={`${image}-${index}`} onClick={() => setSelectedImage(image)} aria-label={`Ver fotografía ${index + 1}`} aria-pressed={selectedImage === image}>
                <img src={imageUrl(image, 240)} alt="" />
              </button>
            ))}
          </div>
          <p className="gallery-caption">Fotografías ilustrativas de demostración</p>
        </div>
        <div className="product-detail-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> {product.category.toUpperCase()}</p>
          <span className="demo-product-label">PRODUCTO DE DEMOSTRACIÓN</span>
          <h1>{product.name}</h1>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p className="detail-description">{product.description}</p>
          <div className="availability-line"><span className="availability-dot" /> {product.availability}</div>
          <button type="button" className="button button-dark detail-add-button" onClick={handleAdd}>Agregar al carrito <ArrowIcon /></button>
          {added && <p className="add-confirmation" role="status">Agregado a tu bolsa. <Link to="/carrito">Ver carrito</Link></p>}
          <dl className="detail-specs"><div><dt>Artesana</dt><dd>{artisan?.name}</dd></div><div><dt>Especialidad</dt><dd>{artisan?.craft}</dd></div><div><dt>Materiales</dt><dd>{product.materials}</dd></div></dl>
          {artisan && (
            <div className="detail-artisan">
              <img src={imageUrl(artisan.image, 120)} alt="" />
              <div><span>CREADO POR</span><strong>{artisan.name}</strong><Link to="/artesanas">Conocer perfiles <ArrowIcon /></Link></div>
            </div>
          )}
        </div>
      </div>
      {otherProducts.length > 0 && (
        <section className="related-products">
          <div className="related-heading"><div><p className="eyebrow">DEL MISMO TALLER</p><h2>Más piezas de {artisan?.name.split(' ')[0]}</h2></div><Link className="text-link" to="/artesanas">Ver artesanas <ArrowIcon /></Link></div>
          <div className="product-grid">{otherProducts.map((item) => <ProductCard key={item.id} product={item} />)}</div>
        </section>
      )}
    </section>
  )
}

export default function ProductDetailPage() {
  const { productId } = useParams()
  const product = products.find((item) => item.id === productId)

  if (!product) return <Navigate to="/catalogo" replace />
  return <ProductDetail key={product.id} product={product} />
}