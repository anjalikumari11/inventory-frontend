import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import MetricItem from './MetricItem'

function HeroMetrics({ metrics }) {
  return (
    <div className="flex h-full flex-col justify-center px-6 py-6">
      <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-white/65">Live performance</p>
      <div className="mt-2">{metrics.map((metric) => <MetricItem key={metric.label} metric={metric} />)}</div>
      <Link to="/reports" className="mt-2 inline-flex items-center gap-2 self-start text-[0.68rem] font-semibold text-[var(--sage-green)] transition-colors hover:text-white">
        More insights <ArrowUpRight size={13} />
      </Link>
    </div>
  )
}

export default HeroMetrics
