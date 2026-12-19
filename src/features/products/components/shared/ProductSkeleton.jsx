function ProductSkeleton() {
  return <div className="product-grid" aria-label="Loading products">{Array.from({ length: 4 }, (_, index) => <div className="product-skeleton" key={index} />)}</div>
}

export default ProductSkeleton
