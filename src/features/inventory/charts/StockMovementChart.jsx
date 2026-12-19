import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ArrowLeftRight } from 'lucide-react'
import ChartCard from '../../../components/charts/ChartCard'
import ChartTooltip from '../../../components/charts/ChartTooltip'

function StockMovementChart({ data = [] }) {
  const [range, setRange] = useState('7')
  return <ChartCard title="Stock In vs Stock Out" subtitle="External inventory movement · demo reporting data" icon={ArrowLeftRight} action={<select className="inventory-chart-select" value={range} onChange={(event) => setRange(event.target.value)}><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option><option value="custom" disabled>Custom range</option></select>}><div className="inventory-chart" role="img" aria-label="Grouped bar chart comparing incoming and outgoing stock"><ResponsiveContainer width="100%" height="100%"><BarChart data={data}><CartesianGrid vertical={false} stroke="rgba(255,255,255,.14)" /><XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,.65)', fontSize: 10 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,.65)', fontSize: 10 }} width={34} /><Tooltip content={<ChartTooltip formatters={{ incoming: (value) => `${value} units`, outgoing: (value) => `${value} units` }} />} cursor={{ fill: 'rgba(255,255,255,.06)' }} /><Bar dataKey="incoming" name="Incoming" fill="#ffffff" radius={[7,7,0,0]} animationDuration={900} /><Bar dataKey="outgoing" name="Outgoing" fill="#e5a4b6" radius={[7,7,0,0]} animationDuration={900} /></BarChart></ResponsiveContainer></div><div className="inventory-chart-legend"><span><i style={{ background: '#fff' }} />Incoming</span><span><i style={{ background: '#e5a4b6' }} />Outgoing</span></div></ChartCard>
}
export default StockMovementChart
