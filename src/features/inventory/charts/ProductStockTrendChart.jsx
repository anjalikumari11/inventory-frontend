import { TrendingUp } from 'lucide-react'

function ProductStockTrendChart({ data }) {
  if (!data?.length) return <div className="inventory-trend-empty"><TrendingUp /><strong>Historical balance unavailable</strong><p>The backend has not supplied a product-level balance series, so no trend was fabricated.</p></div>
  return null
}
export default ProductStockTrendChart
