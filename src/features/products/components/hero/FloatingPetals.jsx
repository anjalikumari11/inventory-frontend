const petals = [
  { left: '13%', top: '20%', delay: '-1s' }, { left: '78%', top: '18%', delay: '-3s' },
  { left: '82%', top: '67%', delay: '-5s' }, { left: '18%', top: '72%', delay: '-2s' },
  { left: '67%', top: '86%', delay: '-4s' },
]

function FloatingPetals({ style }) {
  return <div className="product-petals" style={style} aria-hidden="true">{petals.map((petal, index) => <i key={index} style={{ left: petal.left, top: petal.top, animationDelay: petal.delay }} />)}</div>
}

export default FloatingPetals
