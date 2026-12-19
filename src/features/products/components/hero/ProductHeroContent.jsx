import { Layers3, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'

function ProductHeroContent({ onManageCategories }) {
  return (
    <motion.div className="product-hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <p className="product-eyebrow">Products / Catalogue</p>
      <h1>Ayudravya<br />Products</h1>
      <p className="product-hero-description">Manage your product catalogue, variants, pricing and availability in one place.</p>
      <div className="product-hero-actions">
        <Link className="product-button product-button--solid" to="/products/new"><Plus size={17} />Add Product</Link>
        <button className="product-button product-button--ghost" type="button" onClick={onManageCategories}><Layers3 size={17} />Manage Categories</button>
      </div>
    </motion.div>
  )
}

export default ProductHeroContent


//helllowwwwwwwwww
//kya haal chaal baccho
//are u mad?