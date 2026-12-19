import { motion, useSpring, useTransform } from 'motion/react'
import { useEffect } from 'react'
import GlassCard from '../shared/GlassCard'

function AnimatedNumber({ value }) {
  const spring = useSpring(0, { stiffness: 80, damping: 18 })
  const display = useTransform(spring, (current) => String(Math.round(current)).padStart(2, '0'))
  useEffect(() => spring.set(value), [spring, value])
  return <motion.span>{display}</motion.span>
}

function ProductStatCard({ icon: Icon, label, value, index }) {
  return (
    <GlassCard className="product-stat-card" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.07, duration: 0.4 }}>
      <Icon aria-hidden="true" />
      <div><p>{label}</p><strong><AnimatedNumber value={value} /></strong></div>
    </GlassCard>
  )
}

export default ProductStatCard
