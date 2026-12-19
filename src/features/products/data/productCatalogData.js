import productDummyData from '../../../data/productDummyData'

const details = {
  'performance-royal': { sku: 'AY-PER-001', price: 999, purchasePrice: 610, gst: 18 },
  'recover-mac-relax': { sku: 'AY-REC-001', price: 799, purchasePrice: 480, gst: 18 },
  'energy-mac-zion': { sku: 'AY-ENE-001', price: 699, purchasePrice: 410, gst: 18 },
  'vitality-mac-ashwajit': { sku: 'AY-VIT-001', price: 849, purchasePrice: 510, gst: 18 },
  'balance-mac-mdhuhar': { sku: 'AY-BAL-001', price: 899, purchasePrice: 540, gst: 18 },
  'burn-mac-fit': { sku: 'AY-BUR-001', price: 749, purchasePrice: 440, gst: 18 },
  'detox-triphala': { sku: 'AY-DET-001', price: 599, purchasePrice: 350, gst: 12 },
  'nourish-moringa': { sku: 'AY-NOU-001', price: 649, purchasePrice: 380, gst: 12 },
}

export const initialProductCatalog = productDummyData.map((product, index) => ({
  ...product,
  ...details[product.id],
  status: index === 7 ? 'archived' : 'active',
  capsuleCount: '30 Capsules',
  description: `${product.name} ${product.variant} Ayurvedic wellness product.`,
  weight: '60 g',
  dimensions: '7 × 7 × 12 cm',
  createdAt: `2026-${String((index % 6) + 1).padStart(2, '0')}-01`,
}))

export const growthData = [
  { month: 'Jul', products: 3 }, { month: 'Aug', products: 4 },
  { month: 'Sep', products: 4 }, { month: 'Oct', products: 6 },
  { month: 'Nov', products: 7 }, { month: 'Dec', products: 8 },
]

export const isDemoProductData = true
