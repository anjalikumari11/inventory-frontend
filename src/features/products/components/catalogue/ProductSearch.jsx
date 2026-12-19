import { Search, X } from 'lucide-react'

function ProductSearch({ value, onChange }) {
  return <label className="product-search"><Search aria-hidden="true" /><span className="sr-only">Search products</span><input value={value} onChange={(event) => onChange(event.target.value)} placeholder="Search product or SKU..." />{value && <button type="button" onClick={() => onChange('')} aria-label="Clear search"><X /></button>}</label>
}

export default ProductSearch
