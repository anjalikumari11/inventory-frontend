import { Area, AreaChart, CartesianGrid, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ChartNoAxesCombined } from 'lucide-react'
import { useState } from 'react'
import { useReducedMotion } from 'motion/react'
import ChartCard from '../../../components/charts/ChartCard'
import ChartLegend from '../../../components/charts/ChartLegend'
import ChartTooltip from '../../../components/charts/ChartTooltip'
import Select from '../../../components/ui/Select'
import { animationConfig } from '../../../constants/animationConfig'
import { chartTheme } from '../../../constants/chartTheme'
import { formatCurrency } from '../../../utils/formatCurrency'

const legendItems = [
  { key: 'revenue', label: 'Revenue', color: chartTheme.revenue },
  { key: 'orders', label: 'Orders', color: chartTheme.orders },
]

function SalesOverviewChart({ data, range, onRangeChange, index }) {
  const [activeSeries, setActiveSeries] = useState(null)
  const prefersReducedMotion = useReducedMotion()

  return (
    <ChartCard index={index} title="Sales Overview" subtitle="Revenue and order velocity" icon={ChartNoAxesCombined} action={
      <Select label="Sales date range" value={range} onChange={onRangeChange} options={[{ value: '7', label: 'Last 7 days' }, { value: '14', label: 'Last 14 days' }]} />
    }>
      <div className="mb-3"><ChartLegend items={legendItems} activeKey={activeSeries} onToggle={(key) => setActiveSeries((current) => current === key ? null : key)} /></div>
      <div className="h-[225px]" role="img" aria-label="Area chart showing revenue and order trends for the selected date range">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 2, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={chartTheme.revenue} stopOpacity={0.28} />
                <stop offset="100%" stopColor={chartTheme.revenue} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke={chartTheme.grid} strokeDasharray="3 5" />
            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: chartTheme.axis, fontSize: 9 }} dy={8} />
            <YAxis yAxisId="revenue" axisLine={false} tickLine={false} tick={{ fill: chartTheme.axis, fontSize: 9 }} tickFormatter={(value) => `₹${value / 1000}k`} />
            <YAxis yAxisId="orders" orientation="right" hide />
            <Tooltip cursor={{ stroke: chartTheme.sage, strokeWidth: 1, strokeDasharray: '3 3' }} content={<ChartTooltip formatters={{ revenue: (value) => formatCurrency(value), orders: (value) => `${value} orders` }} />} />
            <Area yAxisId="revenue" type="monotone" dataKey="revenue" name="Revenue" stroke={chartTheme.revenue} strokeWidth={2} fill="url(#revenueGradient)" opacity={activeSeries && activeSeries !== 'revenue' ? 0.25 : 1} isAnimationActive={!prefersReducedMotion} animationDuration={animationConfig.chartDuration} activeDot={{ r: 4, fill: chartTheme.revenue, stroke: chartTheme.gold, strokeWidth: 2 }} />
            <Line yAxisId="orders" type="monotone" dataKey="orders" name="Orders" stroke={chartTheme.orders} strokeWidth={1.5} dot={false} opacity={activeSeries && activeSeries !== 'orders' ? 0.2 : 0.7} isAnimationActive={!prefersReducedMotion} animationDuration={animationConfig.chartDuration} activeDot={{ r: 3, fill: chartTheme.orders }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  )
}

export default SalesOverviewChart
