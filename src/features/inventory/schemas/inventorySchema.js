import { z } from 'zod'

const quantity = z.coerce.number().int('Quantity must be a whole number').positive('Quantity must be greater than zero').max(1_000_000, 'Maximum quantity is 1,000,000')
const reason = z.string().trim().min(3, 'Reason must contain at least 3 characters').max(500, 'Reason cannot exceed 500 characters')

export const stockInSchema = z.object({ inventoryId: z.string().min(1, 'Select a product or SKU'), quantity, reason, notes: z.string().max(500).optional() })
export const adjustmentSchema = z.object({ inventoryId: z.string().min(1, 'Select a product or SKU'), direction: z.enum(['increase', 'decrease']), quantity, reason })

export function validateReduction(values, available) {
  if (values.direction === 'decrease' && values.quantity > available) return { quantity: 'Stock reduction cannot exceed available stock' }
  return null
}
