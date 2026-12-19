import { z } from 'zod'

export const productSchema = z.object({
  name: z.string().min(2, 'Product name is required'),
  kind: z.enum(['Product', 'Sample', 'Packaging', 'Combo']),
  variant: z.string().min(2, 'Variant is required'),
  category: z.string().min(2, 'Category is required'),
  description: z.string().min(10, 'Add a short description'),
  sku: z.string().min(4, 'SKU is required'),
  price: z.coerce.number().positive('Enter a valid selling price'),
  purchasePrice: z.coerce.number().nonnegative('Enter a valid purchase price'),
  gst: z.coerce.number().min(0).max(28),
  weight: z.string().min(1, 'Weight is required'),
  dimensions: z.string().min(1, 'Dimensions are required'),
  capsuleCount: z.string().min(1, 'Variant label is required'),
  status: z.enum(['active', 'archived']),
  opening: z.coerce.number().int().min(0, 'Opening stock cannot be negative').optional(),
  threshold: z.coerce.number().int().min(0, 'Threshold cannot be negative').optional(),
  image: z.string().optional(),
})
