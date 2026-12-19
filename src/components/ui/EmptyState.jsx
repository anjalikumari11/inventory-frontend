function EmptyState({ title = 'Nothing here yet', description }) { return <div className="glass-card grid min-h-64 place-items-center p-6 text-center"><div><h2>{title}</h2>{description && <p className="text-white/65">{description}</p>}</div></div> }
export default EmptyState
