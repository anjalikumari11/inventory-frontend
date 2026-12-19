import { motion } from 'motion/react'
import AnimatedCounter from '../../../components/ui/AnimatedCounter'

function InventoryStatCard({ icon: Icon, label, value, description, tone = 'lavender', index }) {
  return <motion.article className={`inventory-stat glass-card inventory-stat--${tone}`} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .055, duration: .4 }} whileHover={{ y: -3 }}><span className="inventory-stat-icon"><Icon /></span><div><p>{label}</p><strong><AnimatedCounter value={value} /></strong><small>{description}</small></div><i aria-hidden="true" /></motion.article>
}
export default InventoryStatCard
