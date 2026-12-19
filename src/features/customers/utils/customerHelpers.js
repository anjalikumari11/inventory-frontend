export const getInitials = (name = '') => name.split(' ').filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase()

export const formatCustomerDate = (value, includeTime = false) => new Intl.DateTimeFormat('en-IN', {
  day:'2-digit', month:'short', year:'numeric', ...(includeTime ? { hour:'2-digit', minute:'2-digit', timeZone:'Asia/Kolkata' } : {}),
}).format(new Date(value))

export const customerTypeMeta = {
  new:{ label:'New', tone:'info' },
  repeat:{ label:'Repeat', tone:'success' },
  high_value:{ label:'High Value', tone:'gold' },
  inactive:{ label:'Inactive', tone:'neutral' },
}
