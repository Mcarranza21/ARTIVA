import { Link } from 'react-router-dom'
import { ArrowIcon } from '../components/Icons'
import { artisans, getProductsByArtisan } from '../data/demoData'

export default function ArtisansPage() {
  return (
    <section className="page-shell artisans-page section-wrap">
      <div className="page-heading">
        <p className="eyebrow"><span className="eyebrow-line" /> LAS MANOS DETRÁS DE CADA HISTORIA</p>
        <h1>Artesanas</h1>
        <p>La iniciativa comienza con 15 mujeres de Santa Cruz Chinautla. Sus nombres e historias se mostrarán cuando estén confirmados y autorizados.</p>
      </div>
      <div className="demo-notice" role="note">
        <strong>Directorio de demostración.</strong> Las iniciales identifican perfiles provisionales; no son fotografías de las artesanas. Los perfiles permanecen anónimos hasta contar con datos confirmados y autorización.
      </div>
      <div className="artisan-directory">
        {artisans.map((artisan) => {
          const productCount = getProductsByArtisan(artisan.id).length
          return (
            <article className="artisan-directory-card" key={artisan.id}>
              <Link className="artisan-directory-image" to={`/artesanas/${artisan.id}`} aria-label={`Conocer el perfil demostrativo de ${artisan.name}`}>
                <span className="artisan-directory-monogram" aria-hidden="true">AP</span>
                <span className="artisan-directory-label">PERFIL DEMOSTRATIVO</span>
                <b>{String(artisan.id).slice(-2)}</b>
              </Link>
              <div className="artisan-directory-copy">
                <p className="eyebrow">{artisan.place}</p>
                <h2><Link to={`/artesanas/${artisan.id}`}>{artisan.name}</Link></h2>
                <p>{artisan.craft} · Perfil de demostración</p>
                <div className="artisan-directory-bottom">
                  <span>{productCount} {productCount === 1 ? 'pieza demostrativa' : 'piezas demostrativas'}</span>
                  <Link to={`/artesanas/${artisan.id}`} aria-label={`Ver perfil de ${artisan.name}`}><ArrowIcon diagonal /></Link>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
