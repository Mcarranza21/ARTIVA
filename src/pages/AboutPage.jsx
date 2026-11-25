import { Link } from 'react-router-dom'
import { ArrowIcon } from '../components/Icons'

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div className="about-hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> NUESTRA RAZÓN DE SER</p>
          <h1>Un comercio que<br /><em>conecta historias.</em></h1>
          <p>ARTIVA nace para acercar la riqueza artesanal guatemalteca a quienes buscan piezas con historia y significado.</p>
        </div>
        <div className="about-hero-image">
          <img src="https://images.unsplash.com/photo-1604881991720-f91add269bed?auto=format&fit=crop&w=1300&q=85" alt="Textil artesanal con trama tradicional" />
          <span>HECHO CON RAÍZ EN GUATEMALA</span>
        </div>
      </section>
      <section className="about-story section-wrap">
        <div className="about-story-heading"><p className="eyebrow">EL RETO</p><h2>El talento merece<br />llegar más lejos.</h2></div>
        <div className="about-story-copy">
          <p>Muchas mujeres artesanas sostienen oficios y conocimientos valiosos, pero encontrar nuevos compradores y comunicar el valor de su trabajo puede ser difícil.</p>
          <p>ARTIVA propone una vitrina digital que hace visible cada pieza, acerca a quien la crea con quien la elige y abre un camino para construir relaciones de compra más directas y respetuosas.</p>
        </div>
      </section>
      <section className="about-model">
        <div className="section-wrap">
          <p className="eyebrow"><span className="eyebrow-line" /> CÓMO GENERAMOS VALOR</p>
          <h2>Un modelo construido<br /><em>alrededor de las personas.</em></h2>
          <div className="model-grid">
            <article><span>Visibilidad</span><h3>Historias en primer plano</h3><p>Presentamos el perfil de cada creadora junto a su especialidad y sus piezas.</p></article>
            <article><span>Conexión</span><h3>Del taller a quien compra</h3><p>Facilitamos el descubrimiento y la solicitud de piezas en un espacio accesible.</p></article>
            <article><span>Reconocimiento</span><h3>Valor para cada oficio</h3><p>Comunicamos el trabajo, los materiales y el contexto detrás de cada creación.</p></article>
          </div>
        </div>
      </section>
      <section className="about-closing section-wrap">
        <div><p className="eyebrow">ARTIVA · HECHO CON RAÍZ</p><h2>Elige una pieza.<br /><em>Conecta con su historia.</em></h2></div>
        <Link className="button button-dark" to="/catalogo">Explorar catálogo <ArrowIcon /></Link>
      </section>
    </>
  )
}