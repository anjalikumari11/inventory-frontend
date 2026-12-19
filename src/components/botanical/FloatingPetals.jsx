const petals = ['12%','28%','66%','82%']
function FloatingPetals() { return <div className="pointer-events-none absolute inset-0" aria-hidden="true">{petals.map((left,index) => <i key={left} className="absolute size-2 rounded-[70%_30%] bg-[#f3cfe1]/80" style={{ left, top: `${18 + index * 18}%`, animation: `appPetalFloat ${7 + index}s ease-in-out ${index * -1.2}s infinite` }} />)}</div> }
export default FloatingPetals
