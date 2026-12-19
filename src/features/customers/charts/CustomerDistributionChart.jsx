import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

function CustomerDistributionChart({ customers }) {
  const repeat = customers.filter((customer)=>customer.type==='repeat').length
  const data=[{name:'Repeat customers',value:repeat,color:'#91b39a'},{name:'Other customers',value:customers.length-repeat,color:'#d4b46c'}]
  return <div className="customer-distribution"><div className="customer-donut"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data} dataKey="value" innerRadius="64%" outerRadius="84%" paddingAngle={3} stroke="none" animationDuration={900}>{data.map((entry)=><Cell key={entry.name} fill={entry.color}/>)}</Pie><Tooltip contentStyle={{background:'#202226',border:'1px solid #2a2c30',borderRadius:11,color:'#f5f5f5'}} itemStyle={{color:'#f5f5f5'}}/></PieChart></ResponsiveContainer><div><strong>{customers.length}</strong><span>Total customers</span></div></div><div className="customer-distribution-legend">{data.map((entry)=><div key={entry.name}><i style={{background:entry.color}}/><span>{entry.name}</span><strong>{entry.value}</strong></div>)}</div></div>
}

export default CustomerDistributionChart
