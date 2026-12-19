import { ArrowUpRight, Boxes } from 'lucide-react'
import Button from '../../../components/ui/Button'

function WelcomeBanner() {
  return (
    <div className="flex h-full flex-col justify-center px-6 py-8 lg:px-7">
      <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-white/65">Ayudravya / Business overview</p>
      <h2 className="mt-5 text-[2.35rem] font-medium leading-[0.98] tracking-[-0.045em] text-white lg:text-[2.65rem]">
        Wellness<br /><span className="text-[#f5ddeb]">Performance</span>
      </h2>
      <p className="mt-5 max-w-sm text-xs leading-5 text-[var(--text-secondary)]">
        Real-time insights into your Ayurvedic products, inventory and order performance.
      </p>
      <div className="mt-6 flex flex-wrap gap-2.5">
        <Button to="/orders">Create Order <ArrowUpRight size={14} /></Button>
        <Button to="/inventory" variant="secondary"><Boxes size={14} /> Manage Inventory</Button>
      </div>
    </div>
  )
}

export default WelcomeBanner
