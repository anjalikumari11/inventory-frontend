import { ChevronLeft, ChevronRight } from 'lucide-react'

function CustomerPagination({ page, pages, total, from, to, pageSize, onPage, onPageSize }) {
  return <footer className="customer-pagination"><div><span>Rows per page</span><select value={pageSize} onChange={(event)=>onPageSize(Number(event.target.value))}><option value="5">5</option><option value="10">10</option><option value="25">25</option></select><p>Showing <strong>{total?from:0}–{to}</strong> of <strong>{total}</strong></p></div><nav aria-label="Customer pagination"><button type="button" onClick={()=>onPage(page-1)} disabled={page===1} aria-label="Previous page"><ChevronLeft/></button>{Array.from({length:pages},(_,index)=>index+1).map((number)=><button type="button" key={number} onClick={()=>onPage(number)} className={number===page?'is-active':''} aria-current={number===page?'page':undefined}>{number}</button>)}<button type="button" onClick={()=>onPage(page+1)} disabled={page===pages} aria-label="Next page"><ChevronRight/></button></nav></footer>
}

export default CustomerPagination
