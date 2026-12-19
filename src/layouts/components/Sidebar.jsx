import { navigationGroups } from '../../constants/navigation'
import lavenderFlowers from '../../assets/botanical/lavender-cosmos.png'
import SidebarGroup from './SidebarGroup'
import SidebarHeader from './SidebarHeader'

function Sidebar({ collapsed = false, onNavigate, className = '' }) {
  return (
    <aside
      className={`relative flex h-full flex-col overflow-hidden bg-[var(--sidebar)] text-[var(--color-sidebar-text)] ${className}`}
      aria-label="Primary navigation"
    >
      <SidebarHeader collapsed={collapsed} />
      <img src={lavenderFlowers} alt="" aria-hidden="true" className="pointer-events-none absolute -bottom-16 -left-20 w-64 opacity-[.08] grayscale mix-blend-screen" />
      <nav className={`relative min-h-0 flex-1 overflow-y-auto overscroll-contain ${collapsed ? 'px-2' : 'px-3'}`}>
        {navigationGroups.map((group) => (
          <SidebarGroup key={group.label} group={group} collapsed={collapsed} onNavigate={onNavigate} />
        ))}
      </nav>
      <div className={`relative shrink-0 border-t border-[var(--border-default)] py-3 text-[0.6rem] text-[var(--text-muted)] ${collapsed ? 'text-center' : 'px-5'}`}>
        {collapsed ? 'v1.0' : 'Ayudravya Admin · v1.0'}
      </div>
    </aside>
  )
}

export default Sidebar
