import { Link } from 'react-router-dom'

function Button({ to, variant = 'primary', children, className = '', ...props }) {
  const styles = variant === 'primary'
    ? 'border border-[var(--accent-primary)] bg-[var(--accent-primary)] text-black shadow-[var(--shadow-card)] hover:bg-[#e0c582]'
    : 'border border-[var(--border-default)] bg-[var(--bg-elevated)] text-white hover:border-[rgba(212,180,108,.25)] hover:bg-[var(--bg-hover)]'
  const classes = `inline-flex h-10 items-center justify-center gap-2 rounded-[var(--radius-button)] px-4 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] ${styles} ${className}`

  if (to) return <Link to={to} className={classes} {...props}>{children}</Link>
  return <button type="button" className={classes} {...props}>{children}</button>
}

export default Button
