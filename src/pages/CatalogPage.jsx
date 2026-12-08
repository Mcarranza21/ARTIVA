import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { SearchIcon } from '../components/Icons'
import { categories, getArtisan, products } from '../data/demoData'

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState('featured')
  const activeCategory = searchParams.get('categoria') || 'todas'
  const currentCategory = categories.find((category) => category.slug === activeCategory)

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('es')
    const filtered = products.filter((product) => {
      const artisan = getArtisan(product.artisanId)
      const matchesCategory = activeCategory === 'todas' || product.category === currentCategory?.name
      const searchableText = `${product.name} ${product.category} ${artisan?.name ?? ''} ${product.description}`.toLocaleLowerCase('es')
      return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery))
    })

    if (sortBy === 'price-ascending') return filtered.sort((first, second) => first.price - second.price)
    if (sortBy === 'price-descending') return filtered.sort((first, second) => second.price - first.price)
    if (sortBy === 'name') return filtered.sort((first, second) => first.name.localeCompare(second.name, 'es'))
    return filtered
  }, [activeCategory, currentCategory?.name, query, sortBy])

  function chooseCategory(slug) {
    setSearchParams(slug === 'todas' ? {} : { categoria: slug })
  }

  return (
    <section className="page-shell catalog-page section-wrap">
      <div className="page-heading">
        <p className="eyebrow"><span className="eyebrow-line" /> COLECCIÓN ARTIVA</p>
        <h1>Catálogo</h1>
        <p>Explora cerámica y decoración para el hogar creadas por mujeres artesanas de Santa Cruz Chinautla.</p>
      </div>
      <div className="demo-notice" role="note">
        <strong>Catálogo de demostración.</strong> Productos, precios y disponibilidad son ejemplos; cada artesana establecerá el precio de sus piezas. Las fotografías son ilustrativas.
      </div>
      <div className="catalog-toolbar">
        <label className="search-field">
          <SearchIcon />
          <span className="visually-hidden">Buscar en el catálogo</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar piezas o artesanas" />
        </label>
        <label className="sort-field">
          <span>Ordenar por</span>
          <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
            <option value="featured">Selección ARTIVA</option>
            <option value="price-ascending">Precio: menor a mayor</option>
            <option value="price-descending">Precio: mayor a menor</option>
            <option value="name">Nombre: A a Z</option>
          </select>
        </label>
      </div>
      <div className="catalog-layout">
        <aside className="catalog-sidebar" aria-label="Filtros de catálogo">
          <h2>Categorías</h2>
          <div className="catalog-category-list" role="group" aria-label="Filtrar por categoría">
            <button type="button" className={activeCategory === 'todas' ? 'is-active' : ''} onClick={() => chooseCategory('todas')}>Todas las piezas <span>{products.length}</span></button>
            {categories.map((category) => (
              <button type="button" className={activeCategory === category.slug ? 'is-active' : ''} key={category.slug} onClick={() => chooseCategory(category.slug)}>
                {category.name}<span>{products.filter((product) => product.category === category.name).length}</span>
              </button>
            ))}
          </div>
          <p className="sidebar-demo">Consignación con autoría y precio definidos por cada artesana.</p>
        </aside>
        <div className="catalog-results">
          <div className="results-heading"><span>{visibleProducts.length} {visibleProducts.length === 1 ? 'pieza' : 'piezas'}</span><span>{currentCategory?.name ?? 'Todas las categorías'}</span></div>
          {visibleProducts.length ? (
            <div className="product-grid">
              {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <div className="catalog-empty">
              <h2>No encontramos piezas con esa búsqueda</h2>
              <p>Prueba con otro nombre o cambia la categoría seleccionada.</p>
              <button className="text-link" type="button" onClick={() => { setQuery(''); chooseCategory('todas') }}>Limpiar búsqueda y filtros</button>
              <Link className="catalog-empty-link" to="/artesanas">Conocer a las artesanas</Link>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
