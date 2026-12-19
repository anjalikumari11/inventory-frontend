import { Plus, X } from 'lucide-react'
import { useState } from 'react'

function CategoryManager({ open, categories, onClose }) {
  const [newCategory, setNewCategory] = useState('')
  if (!open) return null
  return <div className="product-modal-backdrop" role="presentation" onMouseDown={onClose}><section className="product-modal product-glass-card" role="dialog" aria-modal="true" aria-labelledby="category-title" onMouseDown={(event) => event.stopPropagation()}><header><div><p>Catalogue structure</p><h2 id="category-title">Manage Categories</h2></div><button type="button" onClick={onClose} aria-label="Close category manager"><X /></button></header><div className="product-category-list">{categories.map((category) => <div key={category}><span>{category}</span><small>Demo category</small></div>)}</div><form onSubmit={(event) => { event.preventDefault(); setNewCategory('') }}><input value={newCategory} onChange={(event) => setNewCategory(event.target.value)} placeholder="New category name" /><button type="submit" disabled={!newCategory.trim()}><Plus />Add</button></form><p className="product-modal-note">Category changes require a backend contract and are disabled in demo mode.</p></section></div>
}

export default CategoryManager
