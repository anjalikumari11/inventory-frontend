function Badge({ children, tone = 'neutral' }) {
  const tones = {
    success: 'bg-[rgba(145,179,154,.14)] text-[#b9d3bf]',
    warning: 'bg-[rgba(229,189,120,.14)] text-[#e9cc94]',
    neutral: 'bg-white/16 text-white',
  }
  return <span className={`rounded-full px-2.5 py-1 text-[0.68rem] font-semibold ${tones[tone]}`}>{children}</span>
}

export default Badge
