function ProductInventorySelect({ items, register, error, disabled }) {
  return <label className="inventory-form-field"><span>Product or SKU</span><select disabled={disabled} {...register('inventoryId')}><option value="">Select product</option>{items.map((item) => <option key={item.id} value={item.id}>{item.name} — {item.variant} ({item.sku})</option>)}</select>{error && <small>{error.message}</small>}</label>
}
export default ProductInventorySelect
