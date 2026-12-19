function ProductVariantForm({ register, errors, editing }) {
  return (
    <fieldset className="product-form-section" id="variants">
      <legend>Variant & pricing</legend>
      <div className="product-form-grid">
        <label>Variant label<input {...register('capsuleCount')} placeholder="30 Capsules" />{errors.capsuleCount && <small>{errors.capsuleCount.message}</small>}</label>
        <label>SKU<input {...register('sku')} placeholder="AY-NEW-001" disabled={editing} />{editing && <small>SKU is permanent.</small>}{errors.sku && <small>{errors.sku.message}</small>}</label>
        <label>Selling price<input type="number" min="0" step="0.01" {...register('price')} />{errors.price && <small>{errors.price.message}</small>}</label>
        <label>Purchase price<input type="number" min="0" step="0.01" {...register('purchasePrice')} />{errors.purchasePrice && <small>{errors.purchasePrice.message}</small>}</label>
      </div>
    </fieldset>
  )
}

export default ProductVariantForm
