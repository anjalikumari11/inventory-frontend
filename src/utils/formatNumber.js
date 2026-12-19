export function formatNumber(value, compact = false) {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 1,
    notation: compact ? 'compact' : 'standard',
  }).format(value)
}
