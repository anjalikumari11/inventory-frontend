function GlassSelect({ label, options, className = '', ...props }) {
  return <label className="grid gap-1.5 text-xs font-semibold text-white"><span>{label}</span><select className={`glass-select px-3 ${className}`} {...props}>{options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>
}
export default GlassSelect
