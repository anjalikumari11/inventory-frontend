import { Database } from 'lucide-react'

function DashboardHeader({ onRefresh, isLoading }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <p className="text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-white/65">Command center</p>
        <h1 className="mt-1 text-xl font-semibold tracking-tight text-white">Business overview</h1>
      </div>
      <button type="button" onClick={onRefresh} disabled={isLoading} className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[0.66rem] text-white/75 backdrop-blur-md">
        <Database size={12} className="text-white" /> {isLoading?'Syncing API…':'Live API data · Refresh'}
      </button>
    </div>
  )
}

export default DashboardHeader
