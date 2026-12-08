import { Link, Navigate, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { ArrowIcon } from '../components/Icons'
import { artisans, getArtisan, getProductsByArtisan } from '../data/demoData'

export default function ArtisanProfilePage() {
  const { artisanId } = useParams()
  const artisan = getArtisan(artisanId)
  const creations = getProductsByArtisan(artisanId)
  const participantNumber = String(artisan?.id ?? '').slice(-2)

  if (!artisan) return <Navigate to="/artesanas" replace />

  return (
    <section className="artisan-detail-page">
      <div className="artisan-detail-topline section-wrap">
        <nav className="breadcrumbs" aria-label="Ruta de navegación">
          <Link to="/">Inicio</Link><span>/</span><Link to="/artesanas">Artesanas</Link><span>/</span><span>{artisan.name}</span>
        </nav>
        <span className="profile-demo-chip">PERFIL DE DEMOSTRACIÓN</span>
      </div>

      <header className="artisan-profile-hero section-wrap">
        <div className="artisan-profile-hero-image">
          <div className={`artisan-profile-monogram artisan-tone-${Number(participantNumber) % 4}`} role="img" aria-label={`${artisan.name}, perfil de demostración; sin fotografía individual autorizada`}>
            <span className="artisan-profile-monogram-mark" aria-hidden="true">AP</span>
            <strong>{artisan.name}</strong>
            <small>Sin fotografía individual autorizada</small>
          </div>
        </div>
        <div className="artisan-profile-hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> SANTA CRUZ CHINAUTLA · GUATEMALA</p>
          <p className="artisan-profile-number">PARTICIPANTE {participantNumber}</p>
          <h1>{artisan.name}</h1>
          <p className="artisan-profile-intro">Este perfil de demostración está preparado para presentar su trabajo cuando la participante revise y autorice la información.</p>
          {creations.length > 0 && <Link className="button button-dark" to={`/catalogo?artesana=${artisan.id}`}>Explorar sus productos <ArrowIcon /></Link>}
        </div>
      </header>

      <div className="demo-notice artisan-profile-notice section-wrap" role="note">
        <strong>Perfil demostrativo.</strong> El identificador es provisional. La historia, trayectoria y demás datos se incorporarán únicamente después de ser revisados y autorizados por la participante.
      </div>

      <section className="artisan-story-section section-wrap" aria-labelledby="artisan-story-title">
        <div className="artisan-story-intro">
          <p className="eyebrow"><span className="eyebrow-line" /> UN ESPACIO PARA SU AUTORÍA</p>
          <h2 id="artisan-story-title">Su historia,<br /><em>próximamente.</em></h2>
          <p>Cada pieza tiene una historia y cada artesana una trayectoria. Estamos preparando este espacio para compartir su experiencia, conocimientos y trabajo, siempre con su autorización.</p>
        </div>
        <div className="artisan-future-details" aria-label="Espacios de contenido pendientes de autorización">
          {[
            ['01', 'Mi historia'],
            ['02', 'Mi trayectoria artesanal'],
            ['03', 'Mis técnicas y materiales'],
            ['04', 'Mi proceso de creación'],
          ].map(([number, title]) => (
            <article className="artisan-future-detail" key={title}>
              <span>{number}</span>
              <div>
                <h3>{title}</h3>
                <p>Contenido pendiente de validación y autorización</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="artisan-creations section-wrap" aria-labelledby="artisan-creations-title">
        <div className="artisan-creations-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> PIEZAS VINCULADAS A ESTE PERFIL</p>
            <h2 id="artisan-creations-title">Mis creaciones</h2>
          </div>
          <span>{creations.length} {creations.length === 1 ? 'ejemplo demostrativo' : 'ejemplos demostrativos'}</span>
        </div>
        {creations.length ? (
          <div className="product-grid artisan-creations-grid">
            {creations.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="artisan-no-creations">
            <span className="artisan-empty-mark" aria-hidden="true">A</span>
            <h3>Un espacio para sus creaciones</h3>
            <p>El catálogo de esta participante estará disponible próximamente, cuando se incorporen productos demostrativos vinculados a este perfil.</p>
            <Link className="text-link" to="/catalogo">Explorar el catálogo <ArrowIcon /></Link>
          </div>
        )}
        {creations.length > 0 && (
          <div className="artisan-profile-footer-cta">
            <p>Explora las piezas demostrativas vinculadas a este perfil.</p>
            <Link className="button button-outline" to={`/catalogo?artesana=${artisan.id}`}>Ver sus productos <ArrowIcon /></Link>
          </div>
        )}
      </section>

      <nav className="artisan-profile-pagination section-wrap" aria-label="Otros perfiles demostrativos">
        {artisans.filter((candidate) => candidate.id !== artisan.id).slice(0, 4).map((candidate) => (
          <Link key={candidate.id} to={`/artesanas/${candidate.id}`}>{candidate.name}<ArrowIcon diagonal /></Link>
        ))}
        <Link className="all-artisans-link" to="/artesanas">Ver los 15 perfiles <ArrowIcon /></Link>
      </nav>
    </section>
  )
}
