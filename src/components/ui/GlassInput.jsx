function GlassInput({ label, error, className = '', ...props }) {
  return <label className="grid gap-1.5 text-xs font-semibold text-white"><span>{label}</span><input className={`glass-input px-3 ${className}`} {...props} />{error && <small className="text-[#ffe0e5]">{error}</small>}</label>
}
export default GlassInput
