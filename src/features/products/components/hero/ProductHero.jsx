import ProductStats from '../analytics/ProductStats'
import ProductHeroContent from './ProductHeroContent'
import ProductShowcase from './ProductShowcase'

function ProductHero({ products, onManageCategories }) {
  return <section className="product-hero">
    <ProductHeroContent onManageCategories={onManageCategories} />
    <ProductShowcase products={products} />
    <ProductStats products={products} />
  </section>
}

export default ProductHero
