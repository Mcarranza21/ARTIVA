import { Link } from 'react-router-dom'
import { ArrowIcon } from '../components/Icons'

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div className="about-hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> NUESTRA RAZÓN DE SER</p>
          <h1>Arte que conecta,<br /><em>talento que transforma.</em></h1>
          <p>Una vitrina digital para la cerámica y decoración para el hogar creada por mujeres artesanas de Santa Cruz Chinautla.</p>
        </div>
        <div className="about-hero-image">
          <img src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1300&q=85" alt="Cerámica artesanal, fotografía ilustrativa" />
          <span>CERÁMICA · SANTA CRUZ CHINAUTLA</span>
        </div>
      </section>
      <section className="about-story section-wrap">
        <div className="about-story-heading"><p className="eyebrow">EL RETO</p><h2>El talento merece<br />llegar más lejos.</h2></div>
        <div className="about-story-copy">
          <p>Quince mujeres artesanas de Santa Cruz Chinautla forman parte de esta iniciativa para acercar su trabajo a nuevos compradores y comunicar la autoría y el valor de cada pieza.</p>
          <p>ARTIVA facilita la comercialización digital de cerámica y decoración para el hogar. Cada artesana define sus precios y conserva el reconocimiento por su creación.</p>
        </div>
      </section>
      <section className="about-model">
        <div className="section-wrap">
          <p className="eyebrow"><span className="eyebrow-line" /> CÓMO GENERAMOS VALOR</p>
          <h2>Un modelo construido<br /><em>alrededor de las personas.</em></h2>
          <div className="model-grid">
            <article><span>Consignación</span><h3>Sin inventario propio</h3><p>ARTIVA exhibe las piezas y coordina cada pedido y entrega directamente con su artesana.</p></article>
            <article><span>Remuneración justa</span><h3>El precio lo define la creadora</h3><p>La artesana establece el precio de cada pieza y recibe una remuneración justa por su trabajo.</p></article>
            <article><span>Entrega coordinada</span><h3>Del taller al hogar</h3><p>La persona compradora asume el costo de envío; ARTIVA coordina la entrega con la artesana.</p></article>
          </div>
        </div>
      </section>
      <section className="about-closing section-wrap">
        <div><p className="eyebrow">ARTE QUE CONECTA, TALENTO QUE TRANSFORMA</p><h2>Elige cerámica.<br /><em>Conoce a su creadora.</em></h2></div>
        <Link className="button button-dark" to="/catalogo">Explorar catálogo <ArrowIcon /></Link>
      </section>
    </>
  )
}
