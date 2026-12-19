import { brandLogo } from '../../data/productDummyData'

function SidebarHeader({ collapsed = false }) {
  return (
    <div className={`flex h-[72px] shrink-0 items-center border-b border-[var(--border-default)] ${collapsed ? 'justify-center px-2' : 'px-4'}`}>
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[var(--bg-elevated)] ring-1 ring-[var(--border-default)] shadow-[var(--shadow-card)]">
          <img src={brandLogo} alt="Ayudravya" className="size-9 object-contain" />
        </span>
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-[0.95rem] font-semibold leading-5 tracking-wide text-white">Ayudravya</p>
            <p className="truncate text-[0.62rem] leading-4 text-[var(--text-muted)]">Inventory Management</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default SidebarHeader
