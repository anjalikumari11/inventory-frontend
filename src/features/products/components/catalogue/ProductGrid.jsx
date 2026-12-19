import ProductCard from './ProductCard'

function ProductGrid({ products, onArchive }) {
  return <div className="product-grid">{products.map((product, index) => <ProductCard key={product.id} product={product} index={index} onArchive={onArchive} />)}</div>
}

export default ProductGrid
