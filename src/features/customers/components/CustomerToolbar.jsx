import { Search, SlidersHorizontal, X } from 'lucide-react'

function CustomerToolbar({ search, onSearch, chips, onRemoveChip, onFilters }) {
  return <div className="customer-toolbar-wrap"><div className="customer-toolbar"><label><Search/><span className="sr-only">Search customers</span><input value={search} onChange={(event)=>onSearch(event.target.value)} placeholder="Search customer name, phone, email or customer ID..."/></label><button type="button" onClick={onFilters}><SlidersHorizontal/> Advanced Filters {chips.length>0&&<b>{chips.length}</b>}</button></div>{chips.length>0&&<div className="customer-filter-chips">{chips.map((chip)=><button type="button" key={chip.key} onClick={()=>onRemoveChip(chip.key)}>{chip.label}<X/></button>)}</div>}</div>
}

export default CustomerToolbar
