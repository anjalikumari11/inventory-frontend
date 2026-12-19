import { motion } from 'motion/react'

function GlassButton({ children, className = '', variant = 'ghost', ...props }) {
  return <motion.button whileTap={{ scale: 0.98 }} className={`product-button product-button--${variant} ${className}`} {...props}>{children}</motion.button>
}

export default GlassButton
