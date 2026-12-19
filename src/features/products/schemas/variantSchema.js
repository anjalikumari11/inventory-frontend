import { z } from 'zod'

export const variantSchema = z.object({
  label: z.string().min(1, 'Variant label is required'),
  sku: z.string().min(4, 'SKU is required'),
  price: z.coerce.number().positive('Price must be positive'),
})
