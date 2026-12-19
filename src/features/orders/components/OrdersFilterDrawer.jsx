import { RotateCcw, SlidersHorizontal, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const initialFilters = {
  paymentStatus: '',
  paymentMethod: '',
  shipment: '',
}

function OrdersFilterDrawer({ open, value, onApply, onClose }) {
  const [draft, setDraft] = useState(value)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const previousFocus = document.activeElement
    closeRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      previousFocus?.focus()
    }
  }, [open, onClose, value])

  if (!open) return null

  return (
    <div className="orders-filter-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <aside className="orders-filter-drawer" role="dialog" aria-modal="true" aria-labelledby="orders-filter-title">
        <header>
          <div><SlidersHorizontal /><span><small>REFINE RESULTS</small><h2 id="orders-filter-title">Order filters</h2></span></div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close filters"><X /></button>
        </header>
        <div className="orders-filter-fields">
          <label>Payment status<select value={draft.paymentStatus} onChange={(event) => setDraft({ ...draft, paymentStatus: event.target.value })}><option value="">All payments</option><option value="paid">Paid</option><option value="partial">Partially paid</option><option value="cod">COD pending</option><option value="refunded">Refunded</option></select></label>
          <label>Payment method<select value={draft.paymentMethod} onChange={(event) => setDraft({ ...draft, paymentMethod: event.target.value })}><option value="">All methods</option><option value="Prepaid">Prepaid</option><option value="COD">COD</option><option value="Booking + COD">Booking + COD</option></select></label>
          <label>Shipment status<select value={draft.shipment} onChange={(event) => setDraft({ ...draft, shipment: event.target.value })}><option value="">All shipments</option><option value="booked">Booked</option><option value="unbooked">Not booked</option></select></label>
        </div>
        <p className="orders-filter-note">Filters apply to the visible read-only demo dataset.</p>
        <footer>
          <button type="button" className="orders-secondary-button" onClick={() => setDraft(initialFilters)}><RotateCcw /> Reset</button>
          <button type="button" className="orders-primary-button" onClick={() => { onApply(draft); onClose() }}>Apply filters</button>
        </footer>
      </aside>
    </div>
  )
}

export default OrdersFilterDrawer
