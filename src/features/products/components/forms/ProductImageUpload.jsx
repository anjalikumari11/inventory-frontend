import { ImagePlus, Trash2 } from 'lucide-react'
import { useRef, useState } from 'react'

const acceptedTypes = ['image/jpeg', 'image/png', 'image/webp']

function ProductImageUpload({ value, onChange, error }) {
  const inputRef = useRef(null)
  const [localError, setLocalError] = useState('')

  const handleFile = (file) => {
    if (!file) return
    if (!acceptedTypes.includes(file.type)) return setLocalError('Use a JPEG, PNG or WebP image.')
    if (file.size > 5 * 1024 * 1024) return setLocalError('Image must be smaller than 5 MB.')
    const reader = new FileReader()
    reader.onload = () => { onChange(reader.result); setLocalError('') }
    reader.readAsDataURL(file)
  }

  return (
    <div className="product-image-field">
      <span>Product image</span>
      <div className="product-image-drop" onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); handleFile(event.dataTransfer.files[0]) }}>
        {value ? <img src={value} alt="Product preview" /> : <ImagePlus aria-hidden="true" />}
        <p>{value ? 'Replace product image' : 'Drop an image here or browse'}</p><small>JPEG, PNG or WebP · max 5 MB</small>
        <button type="button" onClick={() => inputRef.current?.click()}>{value ? 'Replace' : 'Choose image'}</button>
        {value && <button className="product-image-remove" type="button" onClick={() => onChange('')}><Trash2 />Remove</button>}
        <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(event) => handleFile(event.target.files[0])} />
      </div>
      {(localError || error) && <small className="product-field-error">{localError || error}</small>}
    </div>
  )
}

export default ProductImageUpload
