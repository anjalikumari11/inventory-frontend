import { Grid2X2, List } from 'lucide-react'
import CategoryTabs from './CategoryTabs'
import ProductFilters from './ProductFilters'
import ProductSearch from './ProductSearch'

function ProductToolbar({ products, filters }) {
  return (
    <section className="product-toolbar" aria-label="Product catalogue controls">
      <CategoryTabs products={products} value={filters.category} onChange={filters.setCategory} />
      <div className="product-toolbar-controls"><ProductSearch value={filters.search} onChange={filters.setSearch} /><ProductFilters value={filters.status} onChange={filters.setStatus} /><div className="product-view-toggle"><button className={filters.view === 'grid' ? 'is-active' : ''} type="button" onClick={() => filters.setView('grid')} aria-label="Grid view"><Grid2X2 /></button><button className={filters.view === 'table' ? 'is-active' : ''} type="button" onClick={() => filters.setView('table')} aria-label="Table view"><List /></button></div></div>
    </section>
  )
}

export default ProductToolbar
