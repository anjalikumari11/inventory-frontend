import { AnimatePresence } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import FloralWreath from '../../../components/botanical/FloralWreath'
import FloatingPetals from '../../../components/botanical/FloatingPetals'
import productDummyData from '../../../data/productDummyData'
import AnimatedBottle from './AnimatedBottle'
import FloatingCapsules from './FloatingCapsules'
import OrbitRing from './OrbitRing'
import ProductSelector from './ProductSelector'

function ProductShowcase() {
  const featuredProducts = productDummyData.filter((product) => ['recover-mac-relax', 'performance-royal', 'balance-mac-mdhuhar', 'energy-mac-zion'].includes(product.id))
  const [activeProduct, setActiveProduct] = useState(featuredProducts[0])
  const [isVisible, setIsVisible] = useState(true)
  const stageRef = useRef(null)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage || !('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.05 })
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  function handlePointerMove(event) {
    const stage = stageRef.current
    if (!stage || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = stage.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    stage.style.setProperty('--parallax-x', `${x * 10}px`)
    stage.style.setProperty('--parallax-y', `${y * 8}px`)
    stage.style.setProperty('--shadow-x', `${x * -10}px`)
    stage.closest('.dashboard-hero')?.style.setProperty('--spotlight-x', `${50 + x * 14}%`)
    stage.closest('.dashboard-hero')?.style.setProperty('--spotlight-y', `${44 + y * 14}%`)
  }

  function resetPointer() {
    const stage = stageRef.current
    if (!stage) return
    stage.style.setProperty('--parallax-x', '0px')
    stage.style.setProperty('--parallax-y', '0px')
    stage.style.setProperty('--shadow-x', '0px')
  }

  return (
    <div ref={stageRef} onPointerMove={handlePointerMove} onPointerLeave={resetPointer} className={`product-stage relative flex min-h-[330px] items-center justify-center overflow-hidden border-y border-[var(--border)] lg:border-y-0 lg:border-x ${isVisible ? '' : 'product-showcase-paused'}`}>
      <div className="absolute left-4 top-4 z-40 rounded-xl border border-white/20 bg-white/10 px-3 py-2 backdrop-blur-md">
        <p className="text-[0.55rem] uppercase tracking-[0.15em] text-white/55">Featured product</p>
        <p className="mt-1 text-xs font-semibold text-white">{activeProduct.name} <span className="text-[var(--gold)]">/ {activeProduct.variant}</span></p>
      </div>
      <div className="absolute right-4 top-4 z-40 text-right">
        <p className="text-[0.55rem] uppercase tracking-[0.14em] text-white/55">Available stock</p>
        <p className="mt-1 text-sm font-semibold text-white">{activeProduct.stock.toLocaleString('en-IN')} <span className="text-[0.62rem] font-normal text-[var(--chart-green)]">Healthy</span></p>
      </div>
      <FloralWreath className="absolute z-[5] h-[94%] w-[94%] object-contain opacity-85 drop-shadow-[0_16px_24px_rgba(63,49,94,.16)] [animation:appFloralBreathe_14s_ease-in-out_infinite]" />
      <OrbitRing />
      <FloatingCapsules />
      <FloatingPetals />
      <AnimatePresence mode="wait"><AnimatedBottle product={activeProduct} /></AnimatePresence>
      <ProductSelector products={featuredProducts} activeProduct={activeProduct} onSelect={setActiveProduct} />
    </div>
  )
}

export default ProductShowcase
