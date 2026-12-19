import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { ChartNoAxesCombined } from 'lucide-react'
import { growthData } from '../../data/productCatalogData'
import GlassCard from '../shared/GlassCard'
import GlassTooltip from '../shared/GlassTooltip'

function ProductGrowthChart() {
  return (
    <GlassCard className="product-growth-card">
      <div className="product-growth-heading"><div><ChartNoAxesCombined /><span>Product Growth</span></div><small>Demo catalogue history</small></div>
      <div className="product-growth-chart" role="img" aria-label="Demo chart showing catalogue growth from three to eight products between July and December">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={growthData} margin={{ top: 12, right: 8, bottom: 0, left: 8 }}>
            <defs><linearGradient id="productArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#fff" stopOpacity=".26" /><stop offset="100%" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,.72)', fontSize: 10 }} />
            <Tooltip content={<GlassTooltip suffix=" products" />} cursor={{ stroke: 'rgba(255,255,255,.28)' }} />
            <Area type="monotone" dataKey="products" stroke="#fff" strokeWidth={2} fill="url(#productArea)" dot={false} activeDot={{ r: 5, fill: '#fff', stroke: 'rgba(255,255,255,.35)', strokeWidth: 6 }} animationDuration={900} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}

export default ProductGrowthChart
