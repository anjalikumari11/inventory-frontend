import { X } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'

function InventoryModal({ open, title, eyebrow, onClose, children }) {
  const panelRef = useRef(null)
  useEffect(() => {
    if (!open) return undefined
    const previous = document.activeElement
    const handleKey = (event) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKey)
    panelRef.current?.querySelector('input,select,button')?.focus()
    return () => { document.removeEventListener('keydown', handleKey); previous?.focus() }
  }, [open, onClose])
  if (!open) return null
  return <motion.div className="inventory-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onMouseDown={onClose}><motion.section ref={panelRef} className="inventory-modal glass-card" role="dialog" aria-modal="true" aria-labelledby="inventory-modal-title" initial={{ opacity: 0, scale: .96, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .25 }} onMouseDown={(event) => event.stopPropagation()}><header><div><p>{eyebrow}</p><h2 id="inventory-modal-title">{title}</h2></div><button type="button" onClick={onClose} aria-label="Close dialog"><X /></button></header>{children}</motion.section></motion.div>
}
export default InventoryModal
