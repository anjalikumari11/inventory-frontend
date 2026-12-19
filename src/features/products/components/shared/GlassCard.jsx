import { motion } from 'motion/react'

function GlassCard({ as: Component = motion.section, className = '', children, ...props }) {
  return <Component className={`product-glass-card ${className}`} {...props}>{children}</Component>
}

export default GlassCard
