import HeroMetrics from './HeroMetrics'
import ProductShowcase from './ProductShowcase'
import WelcomeBanner from './WelcomeBanner'

function ProductHero({ metrics }) {
  return (
    <section className="dashboard-hero relative grid min-h-[360px] overflow-hidden rounded-[22px] border border-white/25 lg:grid-cols-[33%_37%_30%]" aria-label="Ayudravya business overview">
      <div aria-hidden="true" className="noise-overlay pointer-events-none absolute inset-0" />
      <WelcomeBanner />
      <ProductShowcase />
      <HeroMetrics metrics={metrics} />
    </section>
  )
}

export default ProductHero
