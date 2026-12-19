import { useMemo, useRef, useState } from 'react'
import AnimatedBottle from './AnimatedBottle'
import FloralWreath from './FloralWreath'
import FloatingPetals from './FloatingPetals'
import GlowRing from './GlowRing'

function ProductShowcase({ products }) {
  const featured = useMemo(() => products.filter((item) => ['recover-mac-relax', 'performance-royal', 'balance-mac-mdhuhar', 'energy-mac-zion'].includes(item.id)), [products])
  const [selectedId, setSelectedId] = useState('recover-mac-relax')
  const stageRef = useRef(null)
  const layersRef = useRef([])
  const product = featured.find((item) => item.id === selectedId) || featured[0] || products[0]

  const handlePointerMove = (event) => {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    stageRef.current.style.setProperty('--spot-x', `${(x + 0.5) * 100}%`)
    stageRef.current.style.setProperty('--spot-y', `${(y + 0.5) * 100}%`)
    layersRef.current.forEach((node, index) => node && (node.style.transform = `translate3d(${x * (index + 1) * 5}px, ${y * (index + 1) * 5}px, 0)`))
  }
  const reset = () => layersRef.current.forEach((node) => node && (node.style.transform = 'translate3d(0,0,0)'))

  if (!product) return null
  return (
    <div className="product-showcase" ref={stageRef} onPointerMove={handlePointerMove} onPointerLeave={reset}>
      <div ref={(node) => { layersRef.current[0] = node }}><FloralWreath /></div>
      <GlowRing />
      <div ref={(node) => { layersRef.current[1] = node }}><AnimatedBottle product={product} /></div>
      <div ref={(node) => { layersRef.current[2] = node }}><FloatingPetals /></div>
      <div className="product-selector" aria-label="Featured product selector">{featured.map((item) => <button key={item.id} type="button" className={item.id === product.id ? 'is-active' : ''} onClick={() => setSelectedId(item.id)} aria-label={`Show ${item.name}`} />)}</div>
    </div>
  )
}

export default ProductShowcase
