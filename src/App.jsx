import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { CommerceProvider } from './context/CommerceContext'
import SiteLayout from './components/SiteLayout'
import AboutPage from './pages/AboutPage'
import ArtisansPage from './pages/ArtisansPage'
import ArtisanProfilePage from './pages/ArtisanProfilePage'
import CartPage from './pages/CartPage'
import CatalogPage from './pages/CatalogPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import OrderPage from './pages/OrderPage'
import ProductDetailPage from './pages/ProductDetailPage'
import './App.css'
import './pages.css'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <CommerceProvider>
        <ScrollToTop />
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalogo" element={<CatalogPage />} />
            <Route path="/artesanas" element={<ArtisansPage />} />
            <Route path="/artesanas/:artisanId" element={<ArtisanProfilePage />} />
            <Route path="/producto/:productId" element={<ProductDetailPage />} />
            <Route path="/carrito" element={<CartPage />} />
            <Route path="/nosotros" element={<AboutPage />} />
            <Route path="/pedido" element={<OrderPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </CommerceProvider>
    </BrowserRouter>
  )
}
