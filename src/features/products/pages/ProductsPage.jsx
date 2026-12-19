import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import CategoryManager from '../components/forms/CategoryManager'
import ProductHero from '../components/hero/ProductHero'
import ProductEmptyState from '../components/shared/ProductEmptyState'
import ProductSkeleton from '../components/shared/ProductSkeleton'
import ProductGrid from '../components/catalogue/ProductGrid'
import ProductPagination from '../components/catalogue/ProductPagination'
import ProductTable from '../components/catalogue/ProductTable'
import ProductToolbar from '../components/catalogue/ProductToolbar'
import { useProductFilters } from '../hooks/useProductFilters'
import { useProductMutations } from '../hooks/useProductMutations'
import { useProducts } from '../hooks/useProducts'
import '../styles/productTheme.css'
import '../styles/productAnimations.css'
import '../styles/products.css'

function ProductsPage() {
  const { data: products = [], isLoading, isError, refetch } = useProducts()
  const filters = useProductFilters(products)
  const { archiveProduct } = useProductMutations()
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const [archiveTarget, setArchiveTarget] = useState(null)
  const categories = [...new Set(products.map((product) => product.category))]
  const clearFilters = () => { filters.setCategory('All Products'); filters.setStatus('all'); filters.setSearch('') }

  if (isLoading) return <div className="products-page"><ProductSkeleton /></div>
  if (isError) return <div className="products-page product-error"><h1>Products are unavailable</h1><button type="button" onClick={() => refetch()}>Try again</button></div>
  return (
    <motion.div className="products-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <ProductHero products={products} onManageCategories={() => setCategoriesOpen(true)} />
      <ProductToolbar products={products} filters={filters} />
      <AnimatePresence mode="wait"><motion.div key={`${filters.view}-${filters.page}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>{filters.visibleProducts.length ? filters.view === 'grid' ? <ProductGrid products={filters.visibleProducts} onArchive={setArchiveTarget} /> : <ProductTable products={filters.visibleProducts} onArchive={setArchiveTarget} /> : <ProductEmptyState onClear={clearFilters} />}</motion.div></AnimatePresence>
      <ProductPagination page={filters.page} pageCount={filters.pageCount} onChange={filters.setPage} />
      <p className="product-demo-label">Live API catalogue · {filters.filteredProducts.length} products shown</p>
      <CategoryManager open={categoriesOpen} categories={categories} onClose={() => setCategoriesOpen(false)} />
      {archiveTarget && <div className="product-modal-backdrop"><section className="product-confirm product-glass-card" role="alertdialog" aria-modal="true" aria-labelledby="archive-title"><h2 id="archive-title">Archive {archiveTarget.name}?</h2><p>The product stays in the catalogue and can be restored when backend permissions are available.</p><div><button type="button" onClick={() => setArchiveTarget(null)}>Cancel</button><button type="button" onClick={() => archiveProduct.mutate(archiveTarget.id, { onSuccess: () => setArchiveTarget(null) })}>Archive Product</button></div></section></div>}
    </motion.div>
  )
}

export default ProductsPage
