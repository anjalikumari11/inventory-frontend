function OrbitRing() {
  return (
    <div aria-hidden="true" className="absolute inset-[12%] z-10">
      <div className="absolute inset-x-0 top-1/2 h-[45%] -translate-y-1/2 -rotate-[12deg] rounded-[50%] border border-[var(--gold)]/30" />
      <span className="orbit-particle absolute size-1.5 rounded-full bg-[var(--gold)] shadow-[0_0_10px_var(--gold)]" />
    </div>
  )
}

export default OrbitRing
