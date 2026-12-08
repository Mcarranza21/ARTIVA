import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import SectionTitle from '../components/SectionTitle'
import { ArrowIcon } from '../components/Icons'
import { artisans, categories, imageUrl, products } from '../data/demoData'

export default function HomePage() {
  return (
    <>
      <section className="hero-section" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> ARTESANÍA CON PROPÓSITO</p>
          <h1>Arte que conecta,<br /><em>talento que transforma.</em></h1>
          <p className="hero-description">Cerámica y objetos para el hogar creados por mujeres artesanas de Santa Cruz Chinautla.</p>
          <div className="hero-actions">
            <Link className="button button-dark" to="/catalogo">Explorar catálogo <ArrowIcon /></Link>
            <Link className="text-link" to="/artesanas">Conoce a las creadoras <ArrowIcon /></Link>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack" aria-hidden="true">
              <span className="artisan-count-number">15</span>
            </div>
            <p><strong>15 mujeres artesanas · Santa Cruz Chinautla</strong></p>
          </div>
          <span className="hero-index">ARTIVA <i /> SANTA CRUZ CHINAUTLA</span>
        </div>
        <div className="hero-visual">
          <img src={imageUrl('photo-1610701596007-11502861dcfa', 1500)} alt="Cerámica artesanal, fotografía ilustrativa" fetchPriority="high" />
          <div className="hero-image-caption"><span>HECHO EN CHINAUTLA</span><span>Arte que conecta, talento que transforma</span></div>
          <div className="hero-stamp"><span>DESDE</span><strong>Guate<br />mala</strong><i>♥</i></div>
        </div>
        <a className="scroll-cue" href="#categorias"><span /> Desliza para descubrir</a>
      </section>

      <section className="categories-section section-wrap" id="categorias">
        <SectionTitle
          eyebrow="CERÁMICA CON IDENTIDAD"
          title="Barro, oficio y hogar"
          description="Piezas creadas por mujeres artesanas de Santa Cruz Chinautla, con autoría e historia propias."
          action={<Link className="text-link" to="/catalogo">Ver todas las categorías <ArrowIcon /></Link>}
        />
        <div className="category-grid">
          {categories.map((category, index) => (
            <Link className={`category-card category-card-${index + 1}`} to={`/catalogo?categoria=${category.slug}`} key={category.slug}>
              <img src={imageUrl(category.image, 850)} alt="" loading="lazy" />
              <span className="category-shade" />
              <span className="category-copy"><span>{category.detail}</span><strong>{category.name}</strong></span>
              <span className="category-arrow"><ArrowIcon diagonal /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="catalog-section section-wrap" id="destacados">
        <SectionTitle
          eyebrow="PIEZAS DE DEMOSTRACIÓN"
          title="Cerámica que conecta historias"
          description="La iniciativa comienza con 15 mujeres artesanas. Los productos mostrados son ejemplos mientras confirmamos el catálogo con sus creadoras."
          action={<Link className="text-link desktop-link" to="/catalogo">Explorar catálogo <ArrowIcon /></Link>}
        />
        <div className="product-grid">
          {products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
        <Link className="button button-outline mobile-catalog-link" to="/catalogo">Ver todo el catálogo <ArrowIcon /></Link>
      </section>

      <section className="artisan-section home-artisan-section">
        <div className="artisan-intro">
          <p className="eyebrow"><span className="eyebrow-line" /> LAS MANOS DETRÁS DE CADA HISTORIA</p>
          <h2>El arte tiene<br /><em>nombre propio.</em></h2>
          <p>ARTIVA conecta a 15 mujeres artesanas de Santa Cruz Chinautla con compradores mediante una vitrina digital para sus piezas de cerámica y decoración.</p>
          <Link className="button button-light" to="/artesanas">Conoce a las artesanas <ArrowIcon /></Link>
          <span className="artisan-count">15 ARTESANAS <i /> SANTA CRUZ CHINAUTLA</span>
        </div>
        <div className="artisan-list">
          {artisans.slice(0, 3).map((artisan) => (
            <article className="artisan-card" key={artisan.id}>
              <div className="artisan-photo artisan-photo-placeholder" role="img" aria-label={`${artisan.name}, perfil de demostración sin fotografía individual autorizada`}>
                <span className="artisan-home-monogram" aria-hidden="true">AP</span>
                <span>PERFIL DEMOSTRATIVO · {String(artisan.id).slice(-2)}</span>
              </div>
              <div className="artisan-details">
                <div><h3>{artisan.name}</h3><p>{artisan.place}</p></div>
                <span className="artisan-craft">{artisan.craft}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="impact-section" id="impacto">
        <div className="impact-photo">
          <img src={imageUrl('photo-1610701596007-11502861dcfa', 1200)} alt="Piezas de cerámica, fotografía ilustrativa" loading="lazy" />
          <span>EL VALOR DE LO HECHO A MANO</span>
        </div>
        <div className="impact-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> MÁS QUE UNA COMPRA</p>
          <h2>Tu elección<br /><em>teje futuro.</em></h2>
          <p>ARTIVA comercializa digitalmente cerámica y decoración de mujeres de Santa Cruz Chinautla. Cada artesana establece sus precios; ARTIVA coordina pedidos y entregas bajo consignación, sin mantener inventario propio.</p>
          <div className="impact-stats impact-pillars">
            <div><strong>Autoría</strong><span>reconocida en cada pieza</span></div>
            <div><strong>Precio</strong><span>definido por la artesana</span></div>
            <div><strong>Envío</strong><span>a cargo del cliente</span></div>
          </div>
          <Link className="text-link" to="/nosotros">Conoce nuestro propósito <ArrowIcon /></Link>
        </div>
      </section>
    </>
  )
}
