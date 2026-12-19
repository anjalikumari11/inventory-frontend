import { ListTodo } from 'lucide-react'
import ChartCard from '../../../components/charts/ChartCard'
import ActionQueueItem from './ActionQueueItem'

function ActionQueue({ index, items }) {
  return (
    <ChartCard index={index} title="Action Queue" subtitle="Items that need attention" icon={ListTodo}>
      <div className="space-y-1">{items.map((item) => <ActionQueueItem key={item.id} item={item} />)}</div>
    </ChartCard>
  )
}

export default ActionQueue
