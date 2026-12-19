import { demoOrders } from '../../orders/data/ordersDemoData'

const profiles = [
  { id:'CUS-1008', orderId:'AY-260184', email:'arjun.mehta@example.com', city:'Bengaluru', state:'Karnataka', pinCode:'560038', createdAt:'2026-12-03', type:'new' },
  { id:'CUS-1007', orderId:'AY-260183', email:'rohan.sharma@example.com', city:'Gurugram', state:'Haryana', pinCode:'122003', createdAt:'2026-11-18', type:'repeat' },
  { id:'CUS-1006', orderId:'AY-260182', email:'neha.kapoor@example.com', city:'Pune', state:'Maharashtra', pinCode:'411001', createdAt:'2026-10-12', type:'high_value' },
  { id:'CUS-1005', orderId:'AY-260181', email:'kabir.singh@example.com', city:'Mumbai', state:'Maharashtra', pinCode:'400050', createdAt:'2026-09-07', type:'repeat' },
  { id:'CUS-1004', orderId:'AY-260180', email:'aarav.joshi@example.com', city:'Ahmedabad', state:'Gujarat', pinCode:'380009', createdAt:'2026-08-22', type:'repeat' },
  { id:'CUS-1003', orderId:'AY-260179', email:'vivaan.rao@example.com', city:'Hyderabad', state:'Telangana', pinCode:'500033', createdAt:'2026-07-14', type:'inactive' },
  { id:'CUS-1002', orderId:'AY-260178', email:'aditya.nair@example.com', city:'Kochi', state:'Kerala', pinCode:'682036', createdAt:'2026-06-29', type:'inactive' },
  { id:'CUS-1001', orderId:'AY-260177', email:'ishaan.verma@example.com', city:'Lucknow', state:'Uttar Pradesh', pinCode:'226010', createdAt:'2026-05-11', type:'inactive' },
]

export const demoCustomers = profiles.map((profile, index) => {
  const order = demoOrders.find((item) => item.id === profile.orderId)
  const deliveredOrders = profile.type === 'repeat' ? 2 + (index % 2) : order.status === 'delivered' ? 1 : 0
  const totalOrders = deliveredOrders + (['cancelled','ndr','rto'].includes(order.status) ? 1 : 0) + 1
  const totalSpent = deliveredOrders ? order.total * deliveredOrders : 0
  return {
    ...profile,
    name:order.customer.name,
    phone:order.customer.phone,
    address:order.customer.address,
    orders:[order],
    totalOrders,
    deliveredOrders,
    totalSpent,
    outstandingCod:['cancelled','delivered'].includes(order.status) ? 0 : order.cod,
    lastOrderAt:order.createdAt,
    defaultAddress:{ id:`ADDR-${profile.id}`, label:'Home', recipient:order.customer.name, phone:order.customer.phone, line1:order.customer.address.split(',')[0], line2:'', city:profile.city, state:profile.state, pinCode:profile.pinCode, country:'India', isDefault:true },
  }
})

export const customerGrowthData = [
  { month:'Jul', customers:18 }, { month:'Aug', customers:24 }, { month:'Sep', customers:31 },
  { month:'Oct', customers:38 }, { month:'Nov', customers:47 }, { month:'Dec', customers:56 },
]

export const customerDemoNotice = 'Read-only demo data · Customer API and authorization contract are not available in this project.'
