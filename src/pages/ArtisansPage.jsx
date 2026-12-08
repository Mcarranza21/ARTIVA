import { Link } from 'react-router-dom'
import { artisans, formatPrice, getProductsByArtisan, imageUrl } from '../data/demoData'

export default function ArtisansPage() {
  return (
    <section className="page-shell artisans-page section-wrap">
      <div className="page-heading">
        <p className="eyebrow"><span className="eyebrow-line" /> LAS MANOS DETRÁS DE CADA HISTORIA</p>
        <h1>Artesanas</h1>
        <p>La iniciativa comienza con 15 mujeres de Santa Cruz Chinautla. Sus nombres e historias se mostrarán cuando estén confirmados y autorizados.</p>
      </div>
      <div className="demo-notice" role="note">
        <strong>Directorio de demostración.</strong> Las imágenes muestran cerámica ilustrativa, no a las artesanas. Los perfiles permanecen anónimos hasta contar con datos confirmados y autorización.
      </div>
      <div className="artisan-directory">
        {artisans.map((artisan) => {
          const artisanProducts = getProductsByArtisan(artisan.id)
          return (
            <article className="artisan-profile" key={artisan.id}>
              <div className="artisan-profile-photo">
                <img src={imageUrl(artisan.image, 900)} alt="Cerámica ilustrativa; no es una fotografía de la artesana" loading="lazy" />
                <span>IMAGEN ILUSTRATIVA</span>
              </div>
              <div className="artisan-profile-copy">
                <p className="eyebrow">{artisan.place}</p>
                <h2>{artisan.name}</h2>
                <p className="artisan-specialty">{artisan.craft}</p>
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
