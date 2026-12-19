export const movementTypes = [
  'STOCK_IN', 'STOCK_OUT', 'STOCK_ADJUSTMENT', 'ORDER_RESERVATION', 'RESERVATION_RELEASE',
  'COURIER_PICKUP', 'DELIVERED', 'RTO_INITIATED', 'RTO_RECEIVED', 'RTO_INSPECTION', 'DAMAGED_TRANSFER',
]

export const movementLabels = Object.fromEntries(movementTypes.map((type) => [type, type.split('_').map((word) => word[0] + word.slice(1).toLowerCase()).join(' ')]))
