function ProductStatusBadge({ status }) {
  return <span className={`product-status product-status--${status}`}>{status === 'active' ? 'Active' : 'Archived'}</span>
}

export default ProductStatusBadge
