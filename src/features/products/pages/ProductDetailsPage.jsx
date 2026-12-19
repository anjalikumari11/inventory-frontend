import { ArrowLeft, Edit3, Package } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import ProductStatusBadge from '../components/shared/ProductStatusBadge'
import { getBotanicalTheme } from '../constants/botanicalThemes'
import { useProduct } from '../hooks/useProducts'
import '../styles/productTheme.css'
import '../styles/products.css'

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

function ProductDetailsPage() {
  const { productId } = useParams()
  const { data: product, isLoading } = useProduct(productId)
  if (isLoading) return <div className="products-page product-error"><p>Loading product…</p></div>
  if (!product) return <div className="products-page product-error"><h1>Product not found</h1><Link to="/products">Back to products</Link></div>
  const theme = getBotanicalTheme(product.id)
  return <div className="products-page product-details-page"><section className="product-details product-glass-card"><header><Link to="/products" aria-label="Back to products"><ArrowLeft /></Link><ProductStatusBadge status={product.status} /><Link to={`/products/${product.id}/edit`}><Edit3 />Edit Product</Link></header><div className="product-details-hero" style={{ '--detail-glow': theme.glow }}><div><img className="product-details-flowers" src={theme.floralAsset} alt="" /><img className="product-details-bottle" src={product.image} alt={`${product.name} ${product.variant} bottle`} /></div><article><p>Products / Catalogue</p><h1>{product.name}</h1><h2>{product.variant}</h2><p>{product.description}</p><dl><div><dt>SKU</dt><dd>{product.sku}</dd></div><div><dt>Category</dt><dd>{product.category}</dd></div><div><dt>Variant</dt><dd>{product.capsuleCount}</dd></div><div><dt>Available stock</dt><dd>{product.stock.toLocaleString('en-IN')}</dd></div><div><dt>Selling price</dt><dd>{currency.format(product.price)}</dd></div><div><dt>GST</dt><dd>{product.gst}%</dd></div></dl><span className="product-detail-variant"><Package />{product.weight} · {product.dimensions}</span></article></div></section></div>
}

export default ProductDetailsPage
