export const stockBuckets = [
  { key: 'available', label: 'Available', color: '#ffffff' },
  { key: 'reserved', label: 'Reserved', color: '#a49bc8' },
  { key: 'inTransit', label: 'In Transit', color: '#b5d7c2' },
  { key: 'rto', label: 'RTO', color: '#e8cb91' },
  { key: 'quarantine', label: 'Quarantine', color: '#d4b46c' },
  { key: 'damaged', label: 'Damaged', color: '#d9a1ad' },
]

export const stockInReasons = ['Opening stock', 'New inventory received', 'Additional stock received', 'Other']
export const stockOutReasons = ['Missing product', 'Physical stock discrepancy', 'Internal product consumption', 'Authorized stock removal', 'Other']
