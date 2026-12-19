import GlassCard from './GlassCard'
function StatCard({ icon: Icon, label, value }) { return <GlassCard interactive className="p-4"><Icon className="mb-3" /><p className="text-xs text-white/65">{label}</p><strong className="text-2xl text-white">{value}</strong></GlassCard> }
export default StatCard
