import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section aria-labelledby="page-title" className="glass-card flex min-h-72 flex-col items-start justify-center p-8">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-white/65">404 error</p>
      <h1 id="page-title" className="text-3xl font-semibold tracking-tight text-[var(--color-text-primary)]">Page not found</h1>
      <p className="mt-3 text-sm text-[var(--color-text-secondary)]">The page you requested does not exist.</p>
      <Link
        to="/dashboard"
        className="mt-6 inline-flex items-center gap-2 rounded-[var(--radius-button)] border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-medium text-black transition-colors hover:bg-[#e0c582] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
      >
        <ArrowLeft aria-hidden="true" size={17} />
        Back to dashboard
      </Link>
    </section>
  )
}

export default NotFound
