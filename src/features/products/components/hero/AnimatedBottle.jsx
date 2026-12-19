import { AnimatePresence, motion } from 'motion/react'

function AnimatedBottle({ product, style }) {
  return (
    <div className="product-bottle-parallax" style={style}>
      <AnimatePresence mode="wait">
        <motion.img key={product.id} className="product-hero-bottle" src={product.image} alt={`${product.name} ${product.variant} Ayudravya bottle`} initial={{ opacity: 0, y: 28, rotate: -4 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: -18, rotate: 3 }} transition={{ duration: 0.5 }} />
      </AnimatePresence>
    </div>
  )
}

export default AnimatedBottle
