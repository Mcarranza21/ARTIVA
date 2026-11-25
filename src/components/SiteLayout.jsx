import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useCommerce } from '../context/useCommerce'
import { ArrowIcon, BagIcon } from './Icons'

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { cartCount } = useCommerce()
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <div className="announcement">
        Cada pieza cuenta una historia. Cada compra transforma una vida.
        <Link to="/nosotros" onClick={closeMenu}>Descubre nuestro impacto <ArrowIcon diagonal /></Link>
      </div>
      <header className="site-header">
        <Link className="brand" to="/" aria-label="ARTIVA, ir al inicio" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">A</span>
          <span>ARTIVA<small>HECHO CON RAÍZ</small></span>
        </Link>
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          <span /><span />
        </button>
        <nav id="main-navigation" className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Navegación principal">
          <NavLink end to="/" onClick={closeMenu}>Inicio</NavLink>
          <NavLink to="/catalogo" onClick={closeMenu}>Catálogo</NavLink>
          <NavLink to="/artesanas" onClick={closeMenu}>Artesanas</NavLink>
          <NavLink to="/nosotros" onClick={closeMenu}>Nosotros</NavLink>
        </nav>
        <div className="header-actions">
          <Link className="bag-button" to="/carrito" aria-label={`Bolsa de compras, ${cartCount} productos`} onClick={closeMenu}>
            <BagIcon /><span>Mi bolsa</span><b>{cartCount}</b>
          </Link>
        </div>
      </header>
    </>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <Link className="brand brand-footer" to="/">
            <span className="brand-mark" aria-hidden="true">A</span>
            <span>ARTIVA<small>HECHO CON RAÍZ</small></span>
          </Link>
          <p>Arte que conecta comunidades.<br />Talento que transforma historias.</p>
          <span className="footer-location">Guatemala, Centroamérica</span>
        </div>
        <div className="footer-column">
          <h3>Explora</h3>
          <Link to="/catalogo">Catálogo</Link>
          <Link to="/artesanas">Artesanas</Link>
          <Link to="/carrito">Mi bolsa</Link>
        </div>
        <div className="footer-column">
          <h3>Conócenos</h3>
          <Link to="/nosotros">Nuestra historia</Link>
          <Link to="/pedido">Solicitar pedido</Link>
          <a href="mailto:hola@artiva.gt">Trabaja con nosotras</a>
        </div>
        <div className="footer-contact">
          <h3>Hablemos bonito</h3>
          <p>¿Tienes una pregunta o quieres colaborar?</p>
          <a href="mailto:hola@artiva.gt">hola@artiva.gt <ArrowIcon diagonal /></a>
          <span>Instagram&nbsp;&nbsp; · &nbsp;&nbsp;Facebook</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2025 ARTIVA. Hecho con raíz en Guatemala.</span>
        <span>Comercio justo · Diseño con propósito</span>
      </div>
    </footer>
  )
}

export default function SiteLayout() {
  return (
    <>
      <SiteHeader />
      <main className="route-main"><Outlet /></main>
      <SiteFooter />
    </>
  )
}