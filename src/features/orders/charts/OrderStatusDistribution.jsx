import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { orderStatusMeta } from '../data/ordersDemoData'

const colors = { confirmed:'#d4b46c', packed:'#e5bd78', in_transit:'#91a9d0', out_for_delivery:'#7694c3', delivered:'#91b39a', ndr:'#c9a45f', rto:'#d18b96', cancelled:'#9a646c', draft:'#73777f' }

function OrderStatusDistribution({ orders }) {
  const data = Object.entries(orders.reduce((acc,order)=>({...acc,[order.status]:(acc[order.status]??0)+1}),{})).map(([name,value])=>({name,value,label:orderStatusMeta[name]?.label??name,color:colors[name]}))
  return <div className="orders-distribution"><div className="orders-donut"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data} dataKey="value" nameKey="label" innerRadius="64%" outerRadius="84%" paddingAngle={2} stroke="none" animationDuration={900}>{data.map((entry)=><Cell key={entry.name} fill={entry.color}/>)}</Pie><Tooltip contentStyle={{background:'#202226',border:'1px solid #2a2c30',borderRadius:12,color:'#f5f5f5'}} itemStyle={{color:'#f5f5f5'}}/></PieChart></ResponsiveContainer><div><strong>{orders.length}</strong><span>Total orders</span></div></div><div className="orders-legend">{data.map((entry)=><div key={entry.name}><i style={{background:entry.color}}/><span>{entry.label}</span><strong>{entry.value}</strong></div>)}</div></div>
}

export default OrderStatusDistribution
