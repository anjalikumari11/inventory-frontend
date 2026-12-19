import { motion } from 'motion/react'

function ChartTooltip({ active, label, payload, formatters = {} }) {
  if (!active || !payload?.length) return null

  return (
    <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="min-w-36 rounded-xl border border-[var(--border-default)] bg-[var(--bg-elevated)] p-3 text-[var(--text-primary)] shadow-xl backdrop-blur-xl">
      <p className="mb-2 text-[0.68rem] font-semibold text-[var(--text-dark)]">{label}</p>
      <div className="space-y-1.5">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center justify-between gap-5 text-[0.65rem]">
            <span className="flex items-center gap-2 text-[var(--text-muted)]"><span className="size-1.5 rounded-full" style={{ background: entry.color }} />{entry.name}</span>
            <span className="font-semibold text-[var(--text-dark)]">{formatters[entry.dataKey]?.(entry.value) ?? entry.value}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default ChartTooltip
