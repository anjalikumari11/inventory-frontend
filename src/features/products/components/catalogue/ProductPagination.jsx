import { ChevronLeft, ChevronRight } from 'lucide-react'

function ProductPagination({ page, pageCount, onChange }) {
  if (pageCount <= 1) return null
  return <nav className="product-pagination" aria-label="Product pages"><button type="button" disabled={page === 1} onClick={() => onChange(page - 1)} aria-label="Previous page"><ChevronLeft /></button>{Array.from({ length: pageCount }, (_, index) => <button type="button" className={page === index + 1 ? 'is-active' : ''} key={index} onClick={() => onChange(index + 1)}>{index + 1}</button>)}<button type="button" disabled={page === pageCount} onClick={() => onChange(page + 1)} aria-label="Next page"><ChevronRight /></button></nav>
}

export default ProductPagination
