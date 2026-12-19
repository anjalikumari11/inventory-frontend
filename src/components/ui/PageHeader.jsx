import { motion } from 'motion/react'
import FloralCorner from '../botanical/FloralCorner'

function PageHeader({ title, eyebrow = 'Ayudravya / Workspace', description = 'This workspace is ready for the next supported business workflow.' }) {
  return <motion.header className="glass-card relative min-h-56 overflow-hidden p-6 sm:p-8" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .4 }}><div className="relative z-10 max-w-xl"><p className="page-eyebrow">{eyebrow}</p><h1 className="page-title mt-4">{title}</h1><p className="page-description mt-4 max-w-lg">{description}</p><span className="mt-5 inline-flex rounded-[var(--radius-button)] border border-[var(--border-default)] bg-[var(--bg-elevated)] px-3 py-1.5 text-[.65rem] font-semibold text-[var(--text-secondary)]">Module foundation · No demo records added</span></div><FloralCorner className="pointer-events-none absolute -bottom-28 -right-20 w-[360px] opacity-[.08] grayscale mix-blend-screen" /></motion.header>
}
export default PageHeader
