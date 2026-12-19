import { ChevronLeft, ChevronRight } from 'lucide-react'

function OrdersPagination({ page, pages, total, from, to, onChange }) {
  return (
    <footer className="orders-pagination">
      <p>Showing <strong>{total ? from : 0}–{to}</strong> of <strong>{total}</strong> orders</p>
      <div>
        <button type="button" onClick={() => onChange(page - 1)} disabled={page === 1} aria-label="Previous page"><ChevronLeft /></button>
        {Array.from({ length: pages }, (_, index) => index + 1).map((number) => <button type="button" key={number} className={number === page ? 'is-active' : ''} onClick={() => onChange(number)} aria-current={number === page ? 'page' : undefined}>{number}</button>)}
        <button type="button" onClick={() => onChange(page + 1)} disabled={page === pages} aria-label="Next page"><ChevronRight /></button>
      </div>
    </footer>
  )
}

export default OrdersPagination
