function MetricItem({ metric }) {
  return (
    <div className="border-b border-white/8 py-4 last:border-b-0">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-[0.62rem] uppercase tracking-[0.14em] text-[var(--text-muted)]">{metric.label}</p>
          <p className="mt-1.5 text-2xl font-medium tracking-tight text-white">{metric.value}</p>
        </div>
        <span className="mb-1 text-[0.65rem] font-semibold text-[var(--chart-green)]">{metric.change}</span>
      </div>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/5">
        <div className="metric-progress h-full rounded-full bg-gradient-to-r from-white/75 to-[#f0c9df]" style={{ width: `${metric.progress}%` }} />
      </div>
    </div>
  )
}

export default MetricItem
