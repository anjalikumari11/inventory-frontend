import { Flower2 } from 'lucide-react'

function ProductEmptyState({ onClear }) {
  return <div className="product-empty"><Flower2 aria-hidden="true" /><h3>No products found</h3><p>Try a different search or filter.</p><button type="button" onClick={onClear}>Clear filters</button></div>
}

export default ProductEmptyState
