function ChartLegend({ items, activeKey, onToggle }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {items.map((item) => (
        <button
          key={item.key}
          type="button"
          onClick={() => onToggle?.(item.key)}
          className={`flex items-center gap-2 text-[0.66rem] transition-opacity ${activeKey && activeKey !== item.key ? 'opacity-40' : 'text-[var(--text-secondary)]'}`}
        >
          <span className="size-2 rounded-full" style={{ background: item.color }} />{item.label}
        </button>
      ))}
    </div>
  )
}

export default ChartLegend
