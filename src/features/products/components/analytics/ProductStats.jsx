import { Archive, Layers3, Package, Tags } from 'lucide-react'
import ProductGrowthChart from './ProductGrowthChart'
import ProductStatCard from './ProductStatCard'

function ProductStats({ products }) {
  const stats = [
    { label: 'Total Products', value: products.length, icon: Package },
    { label: 'Active Products', value: products.filter((item) => item.status === 'active').length, icon: Layers3 },
    { label: 'Categories', value: new Set(products.map((item) => item.category)).size, icon: Tags },
    { label: 'Archived', value: products.filter((item) => item.status === 'archived').length, icon: Archive },
  ]
  return <div className="product-analytics"><div className="product-stats-grid">{stats.map((stat, index) => <ProductStatCard key={stat.label} {...stat} index={index} />)}</div><ProductGrowthChart /></div>
}

export default ProductStats
