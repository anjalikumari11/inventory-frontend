function GlassModal({ open, title, onClose, children }) {
  if (!open) return null
  return <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-sm"><section className="glass-card w-full max-w-lg p-5" role="dialog" aria-modal="true" aria-labelledby="glass-modal-title"><header className="mb-4 flex items-center justify-between"><h2 id="glass-modal-title">{title}</h2><button type="button" onClick={onClose} aria-label="Close modal">×</button></header>{children}</section></div>
}
export default GlassModal
