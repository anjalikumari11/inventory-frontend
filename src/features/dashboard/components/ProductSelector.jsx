function ProductSelector({ products, activeProduct, onSelect }) {
  return (
    <div className="absolute bottom-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 backdrop-blur-md" aria-label="Product selector">
      {products.map((product) => (
        <button
          key={product.id}
          type="button"
          onClick={() => product.available && onSelect(product)}
          disabled={!product.available}
          className={`group relative size-2 rounded-full transition-all ${activeProduct.id === product.id ? 'w-6 bg-[var(--sage-green)]' : product.available ? 'bg-white/40 hover:bg-white' : 'bg-white/15'}`}
          aria-label={product.available ? `Show ${product.name} ${product.variant}` : `${product.name} ${product.variant} image unavailable`}
          title={product.available ? `${product.name} — ${product.variant}` : `${product.name} — asset needed`}
        />
      ))}
    </div>
  )
}

export default ProductSelector
