import { ArrowRight, Minus, Plus } from 'lucide-react'
import { motion } from 'motion/react'
import { formatQuantity } from '../utils/inventoryHelpers'

function StockPreview({ current, quantity, direction = 'increase' }) {
  const amount = Number(quantity || 0)
  const expected = direction === 'decrease' ? Math.max(0, current - amount) : current + amount
  const ChangeIcon = direction === 'decrease' ? Minus : Plus
  return <div className="stock-preview"><div><span>Current available</span><strong>{formatQuantity(current)}</strong></div><ChangeIcon className={direction === 'decrease' ? 'is-decrease' : 'is-increase'} /><div><span>{direction === 'decrease' ? 'Remove' : 'Add'}</span><motion.strong key={amount} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>{formatQuantity(amount)}</motion.strong></div><ArrowRight /><div className="stock-preview-result"><span>Expected available</span><motion.strong key={expected} initial={{ scale: .92 }} animate={{ scale: 1 }}>{formatQuantity(expected)}</motion.strong></div></div>
}
export default StockPreview
