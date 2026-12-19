import { Archive, Edit3, Eye, MoreHorizontal, PackageOpen } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'

function ProductActions({ product, onArchive }) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  return (
    <div className="product-actions" ref={menuRef}>
      <button type="button" aria-label={`Actions for ${product.name}`} aria-expanded={open} onClick={() => setOpen((value) => !value)}><MoreHorizontal /></button>
      {open && <div className="product-action-menu" role="menu"><Link to={`/products/${product.id}`} role="menuitem"><Eye />View Product</Link><Link to={`/products/${product.id}/edit`} role="menuitem"><Edit3 />Edit Product</Link><Link to={`/products/${product.id}/edit#variants`} role="menuitem"><PackageOpen />Manage Variants</Link>{product.status === 'active' && <button type="button" role="menuitem" onClick={() => { setOpen(false); onArchive(product) }}><Archive />Archive Product</button>}</div>}
    </div>
  )
}

export default ProductActions
