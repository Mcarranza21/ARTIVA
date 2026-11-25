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
          <p className="hero-description">Descubre creaciones únicas hechas por manos de mujeres artesanas guatemaltecas.</p>
          <div className="hero-actions">
            <Link className="button button-dark" to="/catalogo">Explorar catálogo <ArrowIcon /></Link>
            <Link className="text-link" to="/artesanas">Conoce a las creadoras <ArrowIcon /></Link>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack" aria-hidden="true">
              {artisans.slice(0, 3).map((artisan) => <img key={artisan.id} src={imageUrl(artisan.image, 80)} alt="" />)}
            </div>
            <p><strong>Impulsando el talento de mujeres artesanas guatemaltecas</strong></p>
          </div>
          <span className="hero-index">ARTIVA <i /> GUATEMALA</span>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1604881991720-f91add269bed?auto=format&fit=crop&w=1500&q=90" alt="Detalle de tejido artesanal con colores y patrones tradicionales" fetchPriority="high" />
          <div className="hero-image-caption"><span>HECHO CON RAÍZ</span><span>Manos que guardan historias</span></div>
          <div className="hero-stamp"><span>DESDE</span><strong>Guate<br />mala</strong><i>♥</i></div>
        </div>
        <a className="scroll-cue" href="#categorias"><span /> Desliza para descubrir</a>
      </section>

      <section className="categories-section section-wrap" id="categorias">
        <SectionTitle
          eyebrow="UN UNIVERSO HECHO A MANO"
          title="Encuentra tu próxima pieza favorita"
          description="Objetos cotidianos con raíces profundas y una historia que merece ser contada."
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
          eyebrow="SELECCIÓN ARTIVA · DEMOSTRACIÓN"
          title="Hecho con tiempo. Hecho para durar."
          description="Una primera selección de piezas para conocer la experiencia ARTIVA."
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
          <p>Perfiles de demostración para conocer a las mujeres creadoras, sus especialidades y las historias detrás de cada oficio.</p>
          <Link className="button button-light" to="/artesanas">Conoce a las artesanas <ArrowIcon /></Link>
          <span className="artisan-count">TALENTO LOCAL <i /> GUATEMALA</span>
        </div>
        <div className="artisan-list">
          {artisans.slice(0, 3).map((artisan) => (
            <article className="artisan-card" key={artisan.id}>
              <div className="artisan-photo">
                <img src={imageUrl(artisan.image, 720)} alt={`Retrato de demostración para ${artisan.name}`} loading="lazy" />
                <span>ARTIVA</span>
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
          <img src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=1200&q=85" alt="Manos trabajando en una pieza artesanal" loading="lazy" />
          <span>EL VALOR DE LO HECHO A MANO</span>
        </div>
        <div className="impact-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> MÁS QUE UNA COMPRA</p>
          <h2>Tu elección<br /><em>teje futuro.</em></h2>
          <p>ARTIVA busca acercar el trabajo de mujeres artesanas a nuevos compradores, reconociendo el valor de su oficio y de sus comunidades.</p>
          <div className="impact-stats impact-pillars">
            <div><strong>Trabajo</strong><span>hecho con dignidad</span></div>
            <div><strong>Liderazgo</strong><span>de mujeres creadoras</span></div>
            <div><strong>Saberes</strong><span>que se transmiten</span></div>
          </div>
          <Link className="text-link" to="/nosotros">Conoce nuestro propósito <ArrowIcon /></Link>
        </div>
      </section>
    </>
  )
}