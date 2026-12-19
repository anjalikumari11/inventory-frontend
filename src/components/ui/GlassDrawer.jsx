function GlassDrawer({ open, title, onClose, children }) {
  if (!open) return null
  return <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"><aside className="glass-card absolute inset-y-0 right-0 w-full max-w-md rounded-none border-y-0 border-r-0 p-5" role="dialog" aria-modal="true" aria-labelledby="glass-drawer-title"><header className="mb-4 flex justify-between"><h2 id="glass-drawer-title">{title}</h2><button type="button" onClick={onClose}>Close</button></header>{children}</aside></div>
}
export default GlassDrawer
