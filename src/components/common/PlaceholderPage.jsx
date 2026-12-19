import PageHeader from '../ui/PageHeader'

function PlaceholderPage({ title }) {
  return <section aria-labelledby="page-title" className="glass-card min-h-72 p-6 sm:p-8"><PageHeader title={title} eyebrow={`Ayudravya / ${title}`} description={`${title} is part of the shared management workspace. Business functionality will appear here when its supported data contract is available.`} /></section>
}

export default PlaceholderPage
