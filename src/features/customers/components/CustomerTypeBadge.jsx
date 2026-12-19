import { customerTypeMeta } from '../utils/customerHelpers'

function CustomerTypeBadge({ value }) {
  const meta = customerTypeMeta[value] ?? customerTypeMeta.inactive
  return <span className={`customer-type-badge customer-type-badge--${meta.tone}`}>{meta.label}</span>
}

export default CustomerTypeBadge
