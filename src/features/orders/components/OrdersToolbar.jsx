import { CalendarDays, Filter, Search, X } from 'lucide-react'

function OrdersToolbar({ search, onSearch, status, onStatus, activeChips, onRemoveChip, onOpenFilters }) {
  return (
    <div className="orders-toolbar-wrap">
      <div className="orders-toolbar">
        <label className="orders-search"><Search /><span className="sr-only">Search orders</span><input value={search} onChange={(event)=>onSearch(event.target.value)} placeholder="Search order ID, customer, phone or AWB..." /></label>
        <button type="button" className="orders-date" disabled title="Server date filters unavailable"><CalendarDays /> Last 30 days</button>
        <label className="orders-status-select"><span className="sr-only">Order status</span><select value={status} onChange={(event)=>onStatus(event.target.value)}><option value="">All statuses</option><option value="draft">Draft</option><option value="confirmed">Confirmed</option><option value="packed">Packed</option><option value="in_transit">In Transit</option><option value="out_for_delivery">Out for Delivery</option><option value="delivered">Delivered</option><option value="ndr">NDR</option><option value="rto">RTO</option><option value="cancelled">Cancelled</option></select></label>
        <button type="button" className="orders-filter-button" onClick={onOpenFilters}><Filter /> Filters</button>
      </div>
      {activeChips.length>0&&<div className="orders-filter-chips">{activeChips.map((chip)=><button type="button" key={chip.key} onClick={()=>onRemoveChip(chip.key)}>{chip.label}<X /></button>)}</div>}
    </div>
  )
}

export default OrdersToolbar
