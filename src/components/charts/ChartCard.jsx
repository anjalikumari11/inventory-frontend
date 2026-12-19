import { motion } from 'motion/react'
import { animationConfig } from '../../constants/animationConfig'

function ChartCard({ title, subtitle, icon: Icon, action, children, className = '', index = 0 }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...animationConfig.card, delay: index * animationConfig.cardStagger }}
      whileHover={{ y: -3, borderColor: 'rgba(212,180,108,.25)', backgroundColor: '#18191d' }}
      className={`min-w-0 rounded-[20px] border border-[var(--glass-border)] bg-[var(--bg-card)] p-4 shadow-[var(--shadow-card)] transition-shadow sm:p-5 ${className}`}
    >
      <header className="mb-4 flex min-h-9 items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {Icon && <span className="flex size-8 shrink-0 items-center justify-center rounded-xl border border-[var(--border-default)] bg-[var(--bg-elevated)] text-[var(--accent-primary)]"><Icon size={16} strokeWidth={1.8} /></span>}
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold text-[var(--text-primary)]">{title}</h2>
            {subtitle && <p className="mt-0.5 truncate text-[0.67rem] text-[var(--text-muted)]">{subtitle}</p>}
          </div>
        </div>
        {action}
      </header>
      {children}
    </motion.section>
  )
}

export default ChartCard
