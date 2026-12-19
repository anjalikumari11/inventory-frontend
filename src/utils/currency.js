export function paiseToRupees(paise) { return Number.isInteger(paise) ? paise / 100 : 0 }
export function rupeesToPaise(rupees) {
  const normalized = String(rupees ?? '').trim()
  if (!/^\d+(?:\.\d{1,2})?$/.test(normalized)) throw new Error('Enter a valid rupee amount with up to two decimal places.')
  const [whole, fraction = ''] = normalized.split('.')
  return Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
}
export function formatPaise(paise) { return new Intl.NumberFormat('en-IN', { style:'currency', currency:'INR', maximumFractionDigits:2 }).format(paiseToRupees(paise)) }
export function isValidRupeeInput(value) { return /^\d+(?:\.\d{0,2})?$/.test(String(value ?? '').trim()) }
