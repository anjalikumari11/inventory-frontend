import { ArrowUpRight, Package } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { getBotanicalTheme } from '../../constants/botanicalThemes'
import ProductStatusBadge from '../shared/ProductStatusBadge'
import ProductActions from './ProductActions'
import ProductCardFlowers from './ProductCardFlowers'

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

function ProductCard({ product, index, onArchive }) {
  const theme = getBotanicalTheme(product.id)
  return (
    <motion.article className="product-card" style={{ '--card-accent': theme.accent, '--card-glow': theme.glow }} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.07, duration: 0.4 }}>
      <ProductActions product={product} onArchive={onArchive} />
      <div className="product-card-visual"><ProductCardFlowers theme={theme} /><img className="product-card-bottle" src={product.image} alt={`${product.name} ${product.variant} bottle`} loading="lazy" /></div>
      <div className="product-card-info"><ProductStatusBadge status={product.status} /><h3>{product.name}</h3><p>{product.variant}</p><small>SKU: {product.sku}</small></div>
      <div className="product-card-footer"><span><Package />{product.capsuleCount}</span><strong>{currency.format(product.price)}</strong><Link to={`/products/${product.id}`} aria-label={`View ${product.name}`}><ArrowUpRight /></Link></div>
    </motion.article>
  )
}

export default ProductCard
