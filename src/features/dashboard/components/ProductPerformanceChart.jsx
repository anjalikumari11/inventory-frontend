import { ChartBarBig } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useMemo, useState } from 'react'
import ChartCard from '../../../components/charts/ChartCard'
import Select from '../../../components/ui/Select'
import { formatCurrency } from '../../../utils/formatCurrency'
import { formatNumber } from '../../../utils/formatNumber'

const metricOptions = [
  { value: 'revenue', label: 'Revenue' },
  { value: 'sold', label: 'Units sold' },
  { value: 'stock', label: 'Available stock' },
]

function ProductPerformanceChart({ metric, onMetricChange, index, products }) {
  const [hoveredId, setHoveredId] = useState(null)
  const maxValue = useMemo(() => Math.max(1, ...products.map((product) => product[metric] ?? 0)), [metric, products])
  const formatValue = (value) => metric === 'revenue' ? formatCurrency(value, true) : formatNumber(value)

  return (
    <ChartCard index={index} title="Product Performance" subtitle="Live inventory comparison" icon={ChartBarBig} action={<Select label="Product performance metric" value={metric} onChange={onMetricChange} options={metricOptions} />}>
      <div className="max-h-[252px] space-y-2 overflow-y-auto pr-1" role="img" aria-label={`Horizontal performance chart comparing products by ${metricOptions.find((item) => item.value === metric)?.label}`}>
        {products.map((product) => (
          <motion.div
            key={product.id}
            onHoverStart={() => setHoveredId(product.id)}
            onHoverEnd={() => setHoveredId(null)}
            className={`group relative grid grid-cols-[38px_minmax(0,1fr)_48px] items-center gap-2 overflow-hidden rounded-xl px-2 py-2.5 transition-colors hover:bg-[var(--forest-green)]/25 ${hoveredId && hoveredId !== product.id ? 'opacity-45' : ''}`}
          >
            <div className="flex h-11 items-center justify-center">
              {product.image ? <img src={product.image} alt={`${product.name} bottle`} className="h-11 w-8 object-contain transition-transform group-hover:scale-110" /> : <span className="flex size-8 items-center justify-center rounded-lg border border-dashed border-[var(--border-hover)] text-[0.6rem] font-semibold text-[var(--text-muted)]">{product.name.slice(0, 2)}</span>}
            </div>
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-[0.7rem] font-medium text-white">{product.name}</p>
                <span className="text-[0.52rem] uppercase text-[var(--text-muted)]">{product.category}</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/5">
                <AnimatePresence mode="wait">
                  <motion.div key={metric} initial={{ width: 0 }} animate={{ width: `${product[metric] / maxValue * 100}%` }} transition={{ duration: 0.5 }} className="h-full rounded-full bg-[var(--primary-green)] group-hover:bg-[var(--chart-green)]" />
                </AnimatePresence>
              </div>
              <p className="mt-1 text-[0.58rem] text-[var(--text-muted)]">{product.variant}</p>
            </div>
            <span className="text-right text-[0.68rem] font-semibold text-white">{formatValue(product[metric])}</span>
          </motion.div>
        ))}
      </div>
    </ChartCard>
  )
}

export default ProductPerformanceChart
