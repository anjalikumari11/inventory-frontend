import { RotateCcw, SlidersHorizontal, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const emptyFilters = { state: '', city: '', minOrders: '', payment: '' }

function CustomerFiltersDrawer({ value, onApply, onClose }) {
  const [draft, setDraft] = useState(value)
  const closeRef = useRef(null)
  useEffect(() => { const previous = document.activeElement; closeRef.current?.focus(); const handler = (event) => event.key === 'Escape' && onClose(); document.addEventListener('keydown', handler); return () => { document.removeEventListener('keydown', handler); previous?.focus() } }, [onClose])
  return <div className="customer-drawer-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><aside className="customer-filter-drawer" role="dialog" aria-modal="true" aria-labelledby="customer-filter-title"><header><div><SlidersHorizontal /><span><small>REFINE RESULTS</small><h2 id="customer-filter-title">Customer filters</h2></span></div><button ref={closeRef} type="button" onClick={onClose} aria-label="Close customer filters"><X /></button></header><div className="customer-filter-fields"><label>State<select value={draft.state} onChange={(event) => setDraft({ ...draft, state: event.target.value })}><option value="">All states</option><option>Maharashtra</option><option>Karnataka</option><option>Gujarat</option><option>Haryana</option></select></label><label>City<input value={draft.city} onChange={(event) => setDraft({ ...draft, city: event.target.value })} placeholder="Enter city" /></label><label>Minimum order count<input type="number" min="0" value={draft.minOrders} onChange={(event) => setDraft({ ...draft, minOrders: event.target.value })} placeholder="Any" /></label><label>Outstanding payment<select value={draft.payment} onChange={(event) => setDraft({ ...draft, payment: event.target.value })}><option value="">Any status</option><option value="outstanding">Outstanding COD</option><option value="clear">No outstanding COD</option></select></label></div><p>Filters apply to the visible read-only demo dataset.</p><footer><button type="button" className="customers-secondary-button" onClick={() => setDraft(emptyFilters)}><RotateCcw /> Reset</button><button type="button" className="customers-primary-button" onClick={() => { onApply(draft); onClose() }}>Apply filters</button></footer></aside></div>
}

export default CustomerFiltersDrawer
