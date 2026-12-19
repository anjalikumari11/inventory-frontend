const capsules = [
  { x: '15%', y: '24%', rotate: '-24deg', duration: '5.4s', delay: '-1s', depth: 'z-10', scale: 0.8 },
  { x: '75%', y: '18%', rotate: '42deg', duration: '7s', delay: '-3s', depth: 'z-10', scale: 0.65 },
  { x: '80%', y: '63%', rotate: '-12deg', duration: '6.2s', delay: '-2s', depth: 'z-30', scale: 0.9 },
  { x: '20%', y: '70%', rotate: '65deg', duration: '7.6s', delay: '-4s', depth: 'z-30', scale: 0.7 },
]

function FloatingCapsules() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      {capsules.map((capsule, index) => (
        <span
          key={index}
          className={`floating-capsule absolute block h-4 w-9 overflow-hidden rounded-full border border-white/10 shadow-lg ${capsule.depth}`}
          style={{
            left: capsule.x,
            top: capsule.y,
            scale: capsule.scale,
            '--capsule-rotate': capsule.rotate,
            '--capsule-duration': capsule.duration,
            '--capsule-delay': capsule.delay,
            '--capsule-drift': index % 2 ? '-7px' : '7px',
          }}
        >
          <span className="absolute inset-y-0 left-0 w-1/2 bg-[#d6b267]" />
          <span className="absolute inset-y-0 right-0 w-1/2 bg-[#704832]" />
          <span className="absolute inset-y-0 left-1/2 w-px bg-black/30" />
        </span>
      ))}
    </div>
  )
}

export default FloatingCapsules
