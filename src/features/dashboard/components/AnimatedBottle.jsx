import { motion } from 'motion/react'
import { animationConfig } from '../../../constants/animationConfig'

function AnimatedBottle({ product }) {
  if (!product.image) return null

  return (
    <motion.div
      key={product.id}
      initial={{ opacity: 0, y: 24, rotate: 2, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
      exit={{ opacity: 0, y: -18, rotate: -3, scale: 0.94 }}
      transition={{ duration: animationConfig.productSwitch, ease: [0.22, 1, 0.36, 1] }}
      className="animated-bottle relative z-20 h-[250px] w-[150px] sm:h-[285px] sm:w-[175px]"
    >
      <img
        src={product.image}
        alt={`${product.name} — ${product.variant} Ayudravya bottle`}
        className="h-full w-full object-contain drop-shadow-[0_22px_20px_rgba(0,0,0,0.65)]"
        draggable="false"
      />
    </motion.div>
  )
}

export default AnimatedBottle
