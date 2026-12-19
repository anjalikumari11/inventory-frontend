import { useMemo, useState } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { ChartPie } from 'lucide-react'
import ChartCard from '../../../components/charts/ChartCard'
import { stockBuckets } from '../constants/stockTypes'
import { formatQuantity } from '../utils/inventoryHelpers'

function DistributionTooltip({ active, payload, total }) { if (!active || !payload?.length) return null; const item = payload[0].payload; return <div className="inventory-chart-tooltip"><strong>{item.name}</strong><span>{formatQuantity(item.value)} units · {Math.round(item.value / total * 100)}%</span></div> }
function StockDistributionChart({ items }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const data = useMemo(() => stockBuckets.map((bucket) => ({ name: bucket.label, key: bucket.key, value: items.reduce((sum,item) => sum + Number(item[bucket.key] || 0), 0), color: bucket.color })), [items])
  const total = data.reduce((sum,item) => sum + item.value, 0)
  return <ChartCard title="Inventory Distribution" subtitle="Tracked physical and allocated stock · delivered excluded" icon={ChartPie}><div className="inventory-distribution"><div className="inventory-donut"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data} dataKey="value" nameKey="name" innerRadius="58%" outerRadius="80%" paddingAngle={2} onMouseLeave={() => setActiveIndex(null)} animationDuration={900}>{data.map((item,index) => <Cell key={item.key} fill={item.color} stroke="transparent" opacity={activeIndex == null || activeIndex === index ? 1 : .3} onMouseEnter={() => setActiveIndex(index)} style={{ transform: activeIndex === index ? 'scale(1.035)' : 'scale(1)', transformOrigin: 'center', transition: '180ms' }} />)}</Pie><Tooltip content={<DistributionTooltip total={total} />} /></PieChart></ResponsiveContainer><div><strong>{formatQuantity(activeIndex == null ? total : data[activeIndex].value)}</strong><span>{activeIndex == null ? 'Tracked units' : data[activeIndex].name}</span></div></div><div className="inventory-distribution-legend">{data.map((item,index) => <button type="button" key={item.key} onMouseEnter={() => setActiveIndex(index)} onMouseLeave={() => setActiveIndex(null)} className={activeIndex != null && activeIndex !== index ? 'is-muted' : ''}><i style={{ background: item.color }} /><span>{item.name}</span><strong>{formatQuantity(item.value)}</strong></button>)}</div></div></ChartCard>
}
export default StockDistributionChart
