import { productDummyData } from '../../../data/productDummyData'

const product = (id) => productDummyData.find((item) => item.id === id)

export const orderStatusMeta = {
  draft: { label: 'Draft', tone: 'neutral' },
  confirmed: { label: 'Confirmed', tone: 'gold' },
  packed: { label: 'Packed', tone: 'warning' },
  in_transit: { label: 'In Transit', tone: 'info' },
  out_for_delivery: { label: 'Out for Delivery', tone: 'info' },
  delivered: { label: 'Delivered', tone: 'success' },
  ndr: { label: 'NDR', tone: 'warning' },
  rto: { label: 'RTO', tone: 'danger' },
  cancelled: { label: 'Cancelled', tone: 'danger' },
}

export const paymentStatusMeta = {
  paid: { label: 'Paid', tone: 'success' },
  partial: { label: 'Partially Paid', tone: 'warning' },
  cod: { label: 'COD Pending', tone: 'neutral' },
  refunded: { label: 'Refunded', tone: 'danger' },
}

export const demoOrders = [
  { id:'AY-260184', createdAt:'2026-12-17T09:42:00', customer:{ name:'Arjun Mehta', phone:'+91 98••• 2145', address:'Indiranagar, Bengaluru, Karnataka 560038' }, items:[{ product:product('performance-royal'), quantity:2, price:999 },{ product:product('recover-mac-relax'), quantity:1, price:799 }], total:2797, paid:500, cod:2297, paymentStatus:'partial', paymentMethod:'Booking + COD', status:'confirmed', awb:null, tracking:'Not Booked' },
  { id:'AY-260183', createdAt:'2026-12-17T08:18:00', customer:{ name:'Rohan Sharma', phone:'+91 97••• 6821', address:'Sector 52, Gurugram, Haryana 122003' }, items:[{ product:product('energy-mac-zion'), quantity:1, price:699 }], total:699, paid:699, cod:0, paymentStatus:'paid', paymentMethod:'Prepaid', status:'packed', awb:'SFX329471850', tracking:'Shipment booked' },
  { id:'AY-260182', createdAt:'2026-12-16T18:04:00', customer:{ name:'Neha Kapoor', phone:'+91 99••• 1472', address:'Koregaon Park, Pune, Maharashtra 411001' }, items:[{ product:product('balance-mac-mdhuhar'), quantity:2, price:899 },{ product:product('detox-triphala'), quantity:1, price:749 }], total:2547, paid:0, cod:2547, paymentStatus:'cod', paymentMethod:'COD', status:'in_transit', awb:'SFX329408721', tracking:'In transit · Delhi hub' },
  { id:'AY-260181', createdAt:'2026-12-16T15:27:00', customer:{ name:'Kabir Singh', phone:'+91 96••• 8034', address:'Bandra West, Mumbai, Maharashtra 400050' }, items:[{ product:product('vitality-mac-ashwajit'), quantity:1, price:849 }], total:849, paid:849, cod:0, paymentStatus:'paid', paymentMethod:'Prepaid', status:'out_for_delivery', awb:'SFX329366450', tracking:'Out for delivery' },
  { id:'AY-260180', createdAt:'2026-12-16T12:11:00', customer:{ name:'Aarav Joshi', phone:'+91 95••• 4910', address:'Navrangpura, Ahmedabad, Gujarat 380009' }, items:[{ product:product('recover-mac-relax'), quantity:3, price:799 }], total:2397, paid:397, cod:2000, paymentStatus:'partial', paymentMethod:'Booking + COD', status:'delivered', awb:'SFX329310884', tracking:'Delivered · 16 Dec' },
  { id:'AY-260179', createdAt:'2026-12-15T17:36:00', customer:{ name:'Vivaan Rao', phone:'+91 94••• 7623', address:'Jubilee Hills, Hyderabad, Telangana 500033' }, items:[{ product:product('burn-mac-fit'), quantity:1, price:799 },{ product:product('nourish-moringa'), quantity:1, price:699 }], total:1498, paid:300, cod:1198, paymentStatus:'partial', paymentMethod:'Booking + COD', status:'ndr', awb:'SFX329244117', tracking:'NDR · Customer unavailable' },
  { id:'AY-260178', createdAt:'2026-12-15T10:09:00', customer:{ name:'Aditya Nair', phone:'+91 93••• 5518', address:'Panampilly Nagar, Kochi, Kerala 682036' }, items:[{ product:product('performance-royal'), quantity:1, price:999 }], total:999, paid:0, cod:999, paymentStatus:'cod', paymentMethod:'COD', status:'rto', awb:'SFX329198504', tracking:'RTO in transit' },
  { id:'AY-260177', createdAt:'2026-12-14T14:52:00', customer:{ name:'Ishaan Verma', phone:'+91 92••• 3189', address:'Gomti Nagar, Lucknow, Uttar Pradesh 226010' }, items:[{ product:product('energy-mac-zion'), quantity:2, price:699 }], total:1398, paid:0, cod:1398, paymentStatus:'cod', paymentMethod:'COD', status:'cancelled', awb:null, tracking:'Not Booked' },
]

export const orderTrendData = [
  { date:'11 Dec', orders:26 }, { date:'12 Dec', orders:34 }, { date:'13 Dec', orders:31 },
  { date:'14 Dec', orders:42 }, { date:'15 Dec', orders:38 }, { date:'16 Dec', orders:49 }, { date:'17 Dec', orders:46 },
]

export const demoOrderNotice = 'Read-only demo data · Orders API contract is not available in this project.'
