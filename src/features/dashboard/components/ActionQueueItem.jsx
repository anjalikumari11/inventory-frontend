import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Badge from '../../../components/ui/Badge'

function ActionQueueItem({ item }) {
  const Icon = item.icon
  return (
    <Link to={item.path} className="group flex items-center gap-3 rounded-xl border border-transparent p-3 transition-colors hover:border-[var(--border)] hover:bg-[var(--card-hover)] focus-visible:outline-2 focus-visible:outline-[var(--sage-green)]">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-[var(--text-secondary)] transition-transform group-hover:-rotate-3 group-hover:text-[var(--sage-green)]"><Icon size={16} /></span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-xs font-medium text-white">{item.label}</span>
        <span className="mt-0.5 block truncate text-[0.64rem] text-[var(--text-muted)]">{item.detail}</span>
      </span>
      <Badge tone={item.tone}>{item.count}</Badge>
      <ChevronRight size={15} className="text-[var(--text-muted)] transition-transform group-hover:translate-x-1" />
    </Link>
  )
}

export default ActionQueueItem
