import { Home, MapPin, Plus } from 'lucide-react'

function CustomerAddresses({ customer }) {
  const address=customer.defaultAddress
  return <section className="customer-profile-panel"><header><div><h2>Saved addresses</h2><p>Delivery addresses available for this customer.</p></div><button type="button" className="customers-primary-button" disabled title="Address API unavailable"><Plus/> Add Address</button></header><article className="saved-address-card"><div><i><Home/></i><span><strong>{address.label}</strong><small>Default delivery address</small></span></div><p><MapPin/>{address.recipient}<br/>{address.line1}<br/>{address.city}, {address.state} {address.pinCode}<br/>{address.country}</p><footer><b>DEFAULT</b><button type="button" disabled>Edit</button></footer></article></section>
}

export default CustomerAddresses
