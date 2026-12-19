import { useCallback, useState } from 'react'
import { Outlet } from 'react-router-dom'
import Footer from './components/Footer'
import MobileSidebar from './components/MobileSidebar'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'

function AdminLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const closeMobileSidebar = useCallback(() => setMobileSidebarOpen(false), [])

  return (
    <div className="app-shell flex min-h-screen w-full overflow-x-hidden bg-[var(--app-gradient)] bg-fixed">
      <div className={`fixed inset-y-0 left-0 z-40 hidden border-r border-[var(--border-default)] transition-[width] duration-200 lg:block ${sidebarCollapsed ? 'w-[76px]' : 'w-[252px]'}`}>
        <Sidebar collapsed={sidebarCollapsed} />
      </div>
      <MobileSidebar open={mobileSidebarOpen} onClose={closeMobileSidebar} />
      <div className={`flex min-h-screen min-w-0 flex-1 flex-col transition-[margin] duration-200 ${sidebarCollapsed ? 'lg:ml-[76px]' : 'lg:ml-[252px]'}`}>
        <Navbar
          sidebarCollapsed={sidebarCollapsed}
          onDesktopToggle={() => setSidebarCollapsed((current) => !current)}
          onMobileOpen={() => setMobileSidebarOpen(true)}
        />
        <main className="min-w-0 flex-1 px-3 py-4 sm:px-5 lg:px-6 lg:py-5">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default AdminLayout
