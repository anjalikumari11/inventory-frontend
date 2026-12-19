import { motion } from 'motion/react'

function GlassCard({ children, interactive = false, className = '', ...props }) {
  return <motion.section className={`glass-card ${interactive ? 'glass-card--interactive' : ''} ${className}`} {...props}>{children}</motion.section>
}
export default GlassCard
