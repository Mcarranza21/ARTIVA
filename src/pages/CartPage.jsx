import { Link } from 'react-router-dom'
import { ArrowIcon, TrashIcon } from '../components/Icons'
import { useCommerce } from '../context/useCommerce'
import { formatPrice, imageUrl } from '../data/demoData'

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeFromCart } = useCommerce()

  return (
    <section className="page-shell cart-page section-wrap">
      <div className="page-heading">
        <p className="eyebrow"><span className="eyebrow-line" /> TU SELECCIÓN ARTIVA</p>
        <h1>Mi bolsa</h1>
        <p>Revisa tus piezas antes de enviar una solicitud de pedido.</p>
      </div>
      <div className="demo-notice" role="note"><strong>Compra de demostración.</strong> Los precios y la disponibilidad son ejemplos. No se procesan pagos.</div>
      {items.length ? (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map(({ product, quantity }) => (
              <article className="cart-item" key={product.id}>
                <Link to={`/producto/${product.id}`} className="cart-item-image"><img src={imageUrl(product.image, 300)} alt={product.alt} /></Link>
                <div className="cart-item-info">
                  <p className="product-maker">{product.category} · Demostración</p>
                  <h2><Link to={`/producto/${product.id}`}>{product.name}</Link></h2>
                  <span>{formatPrice(product.price)} por pieza</span>
                  <div className="quantity-control" aria-label={`Cantidad de ${product.name}`}>
                    <button type="button" onClick={() => updateQuantity(product.id, quantity - 1)} aria-label={`Disminuir cantidad de ${product.name}`}>−</button>
                    <span aria-live="polite">{quantity}</span>
                    <button type="button" onClick={() => updateQuantity(product.id, quantity + 1)} aria-label={`Aumentar cantidad de ${product.name}`}>+</button>
                  </div>
                </div>
                <div className="cart-item-end">
                  <strong>{formatPrice(product.price * quantity)}</strong>
                  <button type="button" className="remove-item" onClick={() => removeFromCart(product.id)} aria-label={`Eliminar ${product.name} de la bolsa`}><TrashIcon /></button>
                </div>
              </article>
            ))}
          </div>
          <aside className="cart-summary">
            <h2>Resumen</h2>
            <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
            <p>La artesana define el precio. ARTIVA coordina el pedido y la entrega bajo consignación; el costo de envío corresponde al cliente. Disponibilidad por confirmar.</p>
            <Link to="/pedido" className="button button-dark">Solicitar pedido <ArrowIcon /></Link>
            <Link className="continue-shopping" to="/catalogo">Seguir explorando</Link>
          </aside>
        </div>
      ) : (
        <div className="cart-empty">
          <span className="empty-bag-mark" aria-hidden="true">A</span>
          <h2>Tu bolsa está esperando una historia</h2>
          <p>Aún no has agregado piezas. Explora el catálogo para encontrar una creación que conecte contigo.</p>
          <Link className="button button-dark" to="/catalogo">Explorar catálogo <ArrowIcon /></Link>
        </div>
      )}
    </section>
  )
}
