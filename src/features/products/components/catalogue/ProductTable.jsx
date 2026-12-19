import ProductActions from './ProductActions'
import ProductStatusBadge from '../shared/ProductStatusBadge'

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

function ProductTable({ products, onArchive }) {
  return <div className="product-table-wrap"><table className="product-table"><thead><tr><th>Product</th><th>SKU</th><th>Category</th><th>Variant</th><th>Price</th><th>Stock</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{products.map((product) => <tr key={product.id}><td><img src={product.image} alt="" /><div><strong>{product.name}</strong><span>{product.variant}</span></div></td><td>{product.sku}</td><td>{product.category}</td><td>{product.capsuleCount}</td><td>{currency.format(product.price)}</td><td>{product.stock.toLocaleString('en-IN')}</td><td><ProductStatusBadge status={product.status} /></td><td><ProductActions product={product} onArchive={onArchive} /></td></tr>)}</tbody></table></div>
}

export default ProductTable
