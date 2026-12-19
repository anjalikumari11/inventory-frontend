import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ChartBarBig } from 'lucide-react'
import ChartCard from '../../../components/charts/ChartCard'
import ChartTooltip from '../../../components/charts/ChartTooltip'

function ProductTick({ x, y, payload, items }) {
  const item = items.find((entry) => entry.name === payload.value)
  return <g transform={`translate(${x},${y})`}><image href={item?.image} x={-86} y={-18} width="24" height="36" preserveAspectRatio="xMidYMid meet" /><text x={-56} y={-1} fill="#fff" fontSize="10" textAnchor="start">{payload.value}</text><text x={-56} y={12} fill="rgba(255,255,255,.55)" fontSize="8" textAnchor="start">{item?.sku}</text></g>
}
function ProductStockChart({ items }) {
  const data = [...items].sort((a,b) => b.available - a.available).slice(0,6)
  return <ChartCard title="Product-Wise Available Stock" subtitle="Highest available SKU balances" icon={ChartBarBig}><div className="inventory-chart" role="img" aria-label="Horizontal bar chart of available stock by product"><ResponsiveContainer width="100%" height="100%"><BarChart data={data} layout="vertical" margin={{ left: 58, right: 24 }}><CartesianGrid horizontal={false} stroke="rgba(255,255,255,.06)" /><XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 9 }} /><YAxis type="category" dataKey="name" axisLine={false} tickLine={false} width={96} tick={<ProductTick items={data} />} /><Tooltip content={<ChartTooltip formatters={{ available: (value) => `${value} units` }} />} cursor={{ fill: 'rgba(255,255,255,.04)' }} /><Bar dataKey="available" name="Available" fill="#d4b46c" radius={[0,8,8,0]} animationDuration={900} /></BarChart></ResponsiveContainer></div></ChartCard>
}
export default ProductStockChart
