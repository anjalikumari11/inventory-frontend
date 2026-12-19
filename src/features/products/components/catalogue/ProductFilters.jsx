function ProductFilters({ value, onChange }) {
  return <label className="product-status-filter"><span className="sr-only">Filter by status</span><select value={value} onChange={(event) => onChange(event.target.value)}><option value="all">All statuses</option><option value="active">Active</option><option value="archived">Archived</option></select></label>
}

export default ProductFilters
