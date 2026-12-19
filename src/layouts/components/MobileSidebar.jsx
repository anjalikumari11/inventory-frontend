import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { motion } from 'motion/react'
import Sidebar from './Sidebar'

function MobileSidebar({ open, onClose }) {
  const panelRef = useRef(null)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    const previousActiveElement = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const focusableElements = panelRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusableElements?.length) return

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousActiveElement?.focus()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        type="button"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        aria-label="Close navigation menu"
        onClick={onClose}
      />
      <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} ref={panelRef} className="relative h-full w-[min(86vw,282px)] border-r border-[var(--border-default)] shadow-2xl shadow-black/50">
        <Sidebar onNavigate={onClose} />
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-lg text-[var(--color-sidebar-text)] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          aria-label="Close navigation menu"
        >
          <X aria-hidden="true" size={20} />
        </button>
      </motion.div>
    </div>
  )
}

export default MobileSidebar
