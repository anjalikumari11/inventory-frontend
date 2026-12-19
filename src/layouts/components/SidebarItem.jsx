import { NavLink } from 'react-router-dom'

function SidebarItem({ item, collapsed = false, onNavigate }) {
  const Icon = item.icon

  return (
    <li className="relative">
      <NavLink
        to={item.path}
        onClick={onNavigate}
        title={collapsed ? item.label : undefined}
        aria-label={collapsed ? item.label : undefined}
        className={({ isActive }) => [
          'group/item relative flex h-10 items-center rounded-xl border text-[0.76rem] font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]',
          collapsed ? 'justify-center px-2' : 'gap-3 px-3',
          isActive
            ? 'border-[rgba(212,180,108,.22)] border-l-[var(--accent-primary)] bg-[var(--bg-elevated)] text-white shadow-[var(--shadow-card)]'
            : 'border-transparent text-[var(--text-secondary)] hover:border-[var(--border-default)] hover:bg-[var(--bg-hover)] hover:text-white',
        ].join(' ')}
      >
        <Icon aria-hidden="true" className="shrink-0 transition-transform duration-200 group-hover/item:translate-x-0.5" size={17} strokeWidth={1.7} />
        {!collapsed && <span className="truncate">{item.label}</span>}
        {collapsed && (
          <span
            role="tooltip"
            className="pointer-events-none absolute left-[calc(100%+0.75rem)] z-50 hidden whitespace-nowrap rounded-lg border border-[var(--border-default)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-white shadow-lg group-hover/item:block group-focus-visible/item:block"
          >
            {item.label}
          </span>
        )}
      </NavLink>
    </li>
  )
}

export default SidebarItem
