import { Link } from 'react-router-dom'
import { artisans, formatPrice, getProductsByArtisan, imageUrl } from '../data/demoData'

export default function ArtisansPage() {
  return (
    <section className="page-shell artisans-page section-wrap">
      <div className="page-heading">
        <p className="eyebrow"><span className="eyebrow-line" /> LAS MANOS DETRÁS DE CADA HISTORIA</p>
        <h1>Artesanas</h1>
        <p>Conoce a las creadoras, sus oficios y las historias que inspiran sus piezas.</p>
      </div>
      <div className="demo-notice" role="note">
        <strong>Perfiles de demostración.</strong> Los nombres, retratos, historias y productos de esta página son ejemplos para mostrar cómo se verá el directorio.
      </div>
      <div className="artisan-directory">
        {artisans.map((artisan) => {
          const artisanProducts = getProductsByArtisan(artisan.id)
          return (
            <article className="artisan-profile" key={artisan.id}>
              <div className="artisan-profile-photo">
                <img src={imageUrl(artisan.image, 900)} alt={`Retrato de demostración para ${artisan.name}`} loading="lazy" />
                <span>PERFIL DE DEMOSTRACIÓN</span>
              </div>
              <div className="artisan-profile-copy">
                <p className="eyebrow">{artisan.place}</p>
                <h2>{artisan.name}</h2>
                <p className="artisan-specialty">Especialidad · {artisan.craft}</p>
                <details className="artisan-story">
                  <summary>Conocer su historia y sus piezas</summary>
                  <p>{artisan.story}</p>
                  <h3>Piezas de {artisan.name.split(' ')[0]}</h3>
                  {artisanProducts.length ? (
                    <ul>
                      {artisanProducts.map((product) => (
                        <li key={product.id}>
                          <Link to={`/producto/${product.id}`}>{product.name}</Link>
                          <span>{formatPrice(product.price)}</span>
                        </li>
                      ))}
                    </ul>
                  ) : <p>Próximamente habrá piezas de demostración para este perfil.</p>}
                </details>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}