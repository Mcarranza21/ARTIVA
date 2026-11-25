import { Link } from 'react-router-dom'
import { ArrowIcon } from '../components/Icons'

export default function NotFoundPage() {
  return (
    <section className="not-found-page section-wrap">
      <p className="eyebrow">RUTA NO DISPONIBLE</p>
      <h1>Esta historia<br /><em>aún no está aquí.</em></h1>
      <p>La página que buscas no existe o cambió de lugar.</p>
      <Link className="button button-dark" to="/">Volver al inicio <ArrowIcon /></Link>
    </section>
  )
}