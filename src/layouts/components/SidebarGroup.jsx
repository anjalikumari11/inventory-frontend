import SidebarItem from './SidebarItem'

function SidebarGroup({ group, collapsed = false, onNavigate }) {
  return (
    <section className="border-b border-white/10 py-3.5 last:border-b-0" aria-labelledby={collapsed ? undefined : `nav-${group.label.toLowerCase().replaceAll(' ', '-')}`}>
      {!collapsed && (
        <h2
          id={`nav-${group.label.toLowerCase().replaceAll(' ', '-')}`}
          className="mb-2 px-3 text-[0.58rem] font-semibold uppercase tracking-[0.19em] text-white/45"
        >
          {group.label}
        </h2>
      )}
      <ul className="space-y-1">
        {group.items.map((item) => (
          <SidebarItem key={item.path} item={item} collapsed={collapsed} onNavigate={onNavigate} />
        ))}
      </ul>
    </section>
  )
}

export default SidebarGroup
