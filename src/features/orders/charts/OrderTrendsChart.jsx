import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

function TooltipContent({ active, label, payload }) { if (!active || !payload?.length) return null;return <div className="orders-chart-tooltip"><span>{label}</span><strong>{payload[0].value} orders</strong></div> }

function OrderTrendsChart({ data }) {
  return <div className="orders-chart" role="img" aria-label="Order trend for the visible period"><ResponsiveContainer width="100%" height="100%"><AreaChart data={data} margin={{top:12,right:10,left:-20,bottom:0}}><defs><linearGradient id="ordersGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#d4b46c" stopOpacity=".28"/><stop offset="100%" stopColor="#d4b46c" stopOpacity="0"/></linearGradient></defs><CartesianGrid vertical={false} stroke="rgba(255,255,255,.06)"/><XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill:'#9ca3af',fontSize:10}}/><YAxis axisLine={false} tickLine={false} tick={{fill:'#9ca3af',fontSize:10}}/><Tooltip content={<TooltipContent/>} cursor={{stroke:'rgba(212,180,108,.25)'}}/><Area type="monotone" dataKey="orders" stroke="#d4b46c" strokeWidth={2.2} fill="url(#ordersGold)" activeDot={{r:4,fill:'#08090b',stroke:'#d4b46c',strokeWidth:2}} animationDuration={900}/></AreaChart></ResponsiveContainer></div>
}

export default OrderTrendsChart
