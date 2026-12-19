import { ChevronDown, LogOut, Settings, UserRound } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../../context/authContextValue'

function ProfileDropdown() {
  const { admin, logout } = useAuth()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)
  const handleLogout = async () => {
    setOpen(false)
    try { await logout() } finally { queryClient.clear(); navigate('/login', { replace:true }) }
  }
  const initials = (admin?.email || 'Admin').slice(0, 2).toUpperCase()

  useEffect(() => {
    if (!open) return undefined

    function handlePointerDown(event) {
      if (!containerRef.current?.contains(event.target)) setOpen(false)
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="flex items-center gap-2 rounded-xl p-1 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white sm:gap-2.5"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Open administrator menu"
      >
        <span className="flex size-8 items-center justify-center rounded-full border border-[rgba(212,180,108,.35)] bg-[rgba(212,180,108,.12)] text-[0.68rem] font-semibold text-[var(--accent-primary)]">{initials}</span>
        <span className="hidden min-w-0 text-left sm:block">
          <span className="block max-w-32 truncate text-[0.7rem] font-semibold leading-4 text-white">{admin?.email || 'Administrator'}</span>
          <span className="block text-[0.58rem] leading-4 text-white/55">{admin?.role || 'Administrator'}</span>
        </span>
        <ChevronDown aria-hidden="true" size={16} className={`hidden text-[var(--color-text-secondary)] transition-transform sm:block ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div role="menu" className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-48 rounded-xl border border-[var(--border-default)] bg-[rgba(20,21,24,.96)] p-1.5 shadow-2xl shadow-black/40 backdrop-blur-2xl">
          <button type="button" role="menuitem" disabled className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[var(--color-text-secondary)] opacity-55">
            <UserRound aria-hidden="true" size={17} />
            My Profile
            <span className="ml-auto text-[0.6rem] uppercase">Soon</span>
          </button>
          <Link to="/settings" role="menuitem" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-[var(--sage-green)]">
            <Settings aria-hidden="true" size={17} />
            Settings
          </Link>
          <div className="my-1 border-t border-[var(--color-border)]" />
          <button type="button" role="menuitem" onClick={handleLogout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[var(--color-danger)] transition-colors hover:bg-white/5">
            <LogOut aria-hidden="true" size={17} />
            Logout
          </button>
        </div>
      )}
    </div>
  )
}

export default ProfileDropdown
