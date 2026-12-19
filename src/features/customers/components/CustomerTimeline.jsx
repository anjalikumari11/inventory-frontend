import { CheckCircle2, Package, UserRound } from 'lucide-react'
import { formatCustomerDate } from '../utils/customerHelpers'

function CustomerTimeline({ customer }) {
  const order=customer.orders[0]
  const events=[{title:'Customer created',detail:'Customer record added to the demo directory.',date:customer.createdAt,icon:UserRound},{title:'Order created',detail:`${order.id} · ${order.items.length} product lines`,date:order.createdAt,icon:Package},{title:order.tracking,detail:order.awb?`AWB ${order.awb}`:'No shipment booked',date:order.createdAt,icon:CheckCircle2}]
  return <section className="customer-profile-panel"><header><div><h2>Customer activity</h2><p>Events derived from currently visible demo records.</p></div></header><ol className="customer-timeline">{events.map((event,index)=>{const Icon=event.icon;return <li key={`${event.title}-${index}`}><i><Icon/></i><span><strong>{event.title}</strong><p>{event.detail}</p><small>{formatCustomerDate(event.date,true)}</small></span></li>})}</ol></section>
}

export default CustomerTimeline
