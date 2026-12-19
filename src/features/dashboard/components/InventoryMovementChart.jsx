import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ChartColumnBig } from 'lucide-react'
import { useState } from 'react'
import { useReducedMotion } from 'motion/react'
import ChartCard from '../../../components/charts/ChartCard'
import ChartLegend from '../../../components/charts/ChartLegend'
import ChartTooltip from '../../../components/charts/ChartTooltip'
import Select from '../../../components/ui/Select'
import { animationConfig } from '../../../constants/animationConfig'
import { chartTheme } from '../../../constants/chartTheme'

const series = [
  { key: 'incoming', label: 'Incoming', color: chartTheme.revenue },
  { key: 'delivered', label: 'Delivered', color: chartTheme.sage },
  { key: 'rto', label: 'RTO received', color: chartTheme.amber },
  { key: 'damaged', label: 'Damaged', color: chartTheme.muted },
]

function InventoryMovementChart({ data, range, onRangeChange, index }) {
  const [activeSeries, setActiveSeries] = useState(null)
  const prefersReducedMotion = useReducedMotion()

  return (
    <ChartCard index={index} title="Inventory Movement" subtitle="RTO reflects undelivered shipments returning to origin" icon={ChartColumnBig} action={
      <Select label="Inventory date range" value={range} onChange={onRangeChange} options={[{ value: '7', label: 'Last 7 days' }, { value: '14', label: 'Last 14 days' }]} />
    }>
      <div className="mb-3"><ChartLegend items={series} activeKey={activeSeries} onToggle={(key) => setActiveSeries((current) => current === key ? null : key)} /></div>
      <div className="h-[235px]" role="img" aria-label="Grouped bar chart of incoming, delivered, RTO received and damaged inventory">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 2, left: -25, bottom: 0 }} barGap={2}>
            <CartesianGrid vertical={false} stroke={chartTheme.grid} strokeDasharray="3 5" />
            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: chartTheme.axis, fontSize: 9 }} dy={8} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: chartTheme.axis, fontSize: 9 }} />
            <Tooltip cursor={{ fill: '#ffffff05' }} content={<ChartTooltip formatters={{ incoming: (v) => `${v} units`, delivered: (v) => `${v} units`, rto: (v) => `${v} units`, damaged: (v) => `${v} units` }} />} />
            {series.map((item) => (
              <Bar key={item.key} dataKey={item.key} name={item.label} fill={item.color} radius={[3, 3, 0, 0]} opacity={activeSeries && activeSeries !== item.key ? 0.18 : 0.88} isAnimationActive={!prefersReducedMotion} animationDuration={animationConfig.chartDuration} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  )
}

export default InventoryMovementChart
