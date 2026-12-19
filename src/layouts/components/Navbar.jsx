import { Bell, Menu, PanelLeftClose, PanelLeftOpen, Search } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { getNavigationItem } from '../../constants/navigation'
import ProfileDropdown from './ProfileDropdown'

const centerLinks = [
  { label: 'Overview', path: '/dashboard' },
  { label: 'Inventory', path: '/inventory' },
  { label: 'Orders', path: '/orders' },
  { label: 'Analytics', path: '/reports' },
  { label: 'Reports', path: '/reports' },
]

function Navbar({ sidebarCollapsed, onDesktopToggle, onMobileOpen }) {
  const { pathname } = useLocation()
  const currentItem = getNavigationItem(pathname)
  const pageTitle = currentItem?.label ?? 'Page not found'
  const ToggleIcon = sidebarCollapsed ? PanelLeftOpen : PanelLeftClose

  return (
    <header className="sticky top-0 z-30 flex h-[72px] shrink-0 items-center border-b border-[var(--border-default)] bg-[var(--navbar)] px-3 backdrop-blur-2xl sm:px-5 lg:px-6">
      <div className="flex min-w-0 items-center gap-2.5">
        <button type="button" onClick={onMobileOpen} className="flex size-9 shrink-0 items-center justify-center rounded-lg text-[var(--text-secondary)] transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-[var(--sage-green)] lg:hidden" aria-label="Open navigation menu">
          <Menu aria-hidden="true" size={19} />
        </button>
        <button type="button" onClick={onDesktopToggle} className="hidden size-9 shrink-0 items-center justify-center rounded-lg text-[var(--text-secondary)] transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-[var(--sage-green)] lg:flex" aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-pressed={sidebarCollapsed}>
          <ToggleIcon aria-hidden="true" size={18} />
        </button>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">{pageTitle}</p>
          <p className="hidden text-[0.58rem] uppercase tracking-[0.14em] text-[var(--text-muted)] sm:block">Ayudravya wellness</p>
        </div>
      </div>

      <nav className="mx-auto hidden items-center gap-1 xl:flex" aria-label="Dashboard sections">
        {centerLinks.map((link) => (
          <NavLink key={link.label} to={link.path} className={({ isActive }) => `rounded-[var(--radius-button)] px-3 py-2 text-[0.7rem] font-medium transition-colors ${isActive && (link.label === 'Overview' || pathname !== '/dashboard') ? 'bg-[var(--bg-elevated)] text-white ring-1 ring-[var(--border-default)]' : 'text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-white'}`}>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-2.5 xl:ml-0">
        <button type="button" disabled className="hidden h-9 w-48 items-center gap-2 rounded-xl border border-[var(--border-default)] bg-[var(--bg-secondary)] px-3 text-left text-[0.67rem] text-[var(--text-muted)] lg:flex" aria-label="Search unavailable" title="Search coming soon">
          <Search size={14} /><span className="flex-1">Search</span><kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 text-[0.56rem]">⌘ K</kbd>
        </button>
        <button type="button" disabled className="relative flex size-9 items-center justify-center rounded-lg text-[var(--text-secondary)] opacity-70" aria-label="Notifications unavailable" title="Notifications coming soon">
          <Bell aria-hidden="true" size={18} /><span className="absolute right-2 top-2 size-1.5 rounded-full bg-[var(--gold)]" />
        </button>
        <div className="hidden h-7 w-px bg-[var(--border)] sm:block" />
        <ProfileDropdown />
      </div>
    </header>
  )
}

export default Navbar
