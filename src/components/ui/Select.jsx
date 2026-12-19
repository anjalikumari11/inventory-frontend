import { ChevronDown } from 'lucide-react'

function Select({ value, onChange, options, label }) {
  return (
    <label className="relative">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-8 appearance-none rounded-full border border-white/25 bg-white/10 py-1 pl-3 pr-8 text-[0.7rem] font-medium text-white outline-none transition-colors hover:border-white/45 focus:border-white/70"
      >
        {options.map((option) => <option className="text-[var(--text-dark)]" key={option.value} value={option.value}>{option.label}</option>)}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={13} />
    </label>
  )
}

export default Select
