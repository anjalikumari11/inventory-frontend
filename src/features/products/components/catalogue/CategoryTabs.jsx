import { motion } from 'motion/react'

function CategoryTabs({ products, value, onChange }) {
  const categories = ['All Products', ...new Set(products.map((product) => product.category))]
  return <div className="product-category-tabs" role="tablist" aria-label="Product categories">{categories.map((category) => { const count = category === 'All Products' ? products.length : products.filter((product) => product.category === category).length; return <button type="button" role="tab" aria-selected={value === category} key={category} onClick={() => onChange(category)}>{value === category && <motion.span className="product-tab-active" layoutId="activeProductCategory" />}<span>{category} ({count})</span></button> })}</div>
}

export default CategoryTabs
