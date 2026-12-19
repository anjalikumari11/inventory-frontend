import { motion } from 'motion/react'
import { animationConfig } from '../../constants/animationConfig'

function Card({ children, className = '', ...props }) {
  return (
    <motion.section
      whileHover={{ y: -2 }}
      transition={{ duration: animationConfig.hoverDuration }}
      className={`glass-card ${className}`}
      {...props}
    >
      {children}
    </motion.section>
  )
}

export default Card
