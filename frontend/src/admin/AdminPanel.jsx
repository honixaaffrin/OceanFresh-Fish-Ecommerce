
import { useState } from 'react'

const emptyForm = {
  name: '',
  description: '',
  category: 'Fresh Fish',
  price: '',
  image: '',
  stock: ''
}

function AdminPanel({ products, onAdd, onUpdate, onDelete }) {
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [saving, setSaving] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
    setSuccess('')
  }

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!form.name.trim() || !form.description.trim()) {
      setError('Please enter product name and description.')
      return
    }

    if (Number(form.price) < 1 || form.price === '') {
      setError('Price must be greater than zero.')
      return
    }

    if (form.stock === '' || Number(form.stock) < 0) {
      setError('Please enter a valid stock quantity.')
      return
    }

    if (!form.image.trim()) {
      setError('Please enter an image URL.')
      return
    }

    const productData = {
      name: form.name.trim(),
      description: form.description.trim(),
      category: form.category,
      price: Number(form.price),
      image: form.image.trim(),
      stock: Number(form.stock)
    }

    try {
      setSaving(true)

      if (editingId !== null) {
        await onUpdate(editingId, productData)
        setSuccess('Product updated successfully!')
      } else {
        await onAdd(productData)
        setSuccess('Product added successfully!')
      }

      setForm(emptyForm)
      setEditingId(null)
    } catch (error) {
      setError(error.message || 'Something went wrong.')
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (product) => {
    setEditingId(product.id)
    setForm({
      name: product.name,
      description: product.description,
      category: product.category,
      price: product.price,
      image: product.image,
      stock: product.stock
    })
    setError('')
    setSuccess('')

    document.getElementById('admin').scrollIntoView({
      behavior: 'smooth'
    })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return
    }

    setError('')
    setSuccess('')

    try {
      await onDelete(id)
      setSuccess('Product deleted successfully!')

      if (editingId === id) {
        resetForm()
      }
    } catch (error) {
      setError(error.message || 'Failed to delete product.')
    }
  }

  return (
    <section className="admin-panel" id="admin">
      <p className="eyebrow">STORE MANAGEMENT</p>
      <h2>Admin Dashboard</h2>

      <form className="admin-form" onSubmit={handleSubmit}>
        <h3>{editingId !== null ? 'Edit Product' : 'Add New Product'}</h3>

        <input
          name="name"
          placeholder="Product name"
          value={form.name}
          onChange={handleChange}
          maxLength={100}
          required
        />

        <textarea
          name="description"
          placeholder="Product description"
          value={form.description}
          onChange={handleChange}
          maxLength={1000}
          required
        />

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          required
        >
          <option>Fresh Fish</option>
          <option>Prawns</option>
          <option>Crabs</option>
          <option>Squid</option>
        </select>

        <input
          name="price"
          type="number"
          placeholder="Price"
          min="1"
          step="0.01"
          value={form.price}
          onChange={handleChange}
          required
        />

        <input
          name="image"
          type="url"
          placeholder="Product image URL"
          value={form.image}
          onChange={handleChange}
          required
        />

        <input
          name="stock"
          type="number"
          placeholder="Stock quantity"
          min="0"
          step="1"
          value={form.stock}
          onChange={handleChange}
          required
        />

        {error && <p role="alert" className="form-error">{error}</p>}
        {success && <p role="status" className="form-success">{success}</p>}

        <button type="submit" disabled={saving}>
          {saving
            ? 'Please wait...'
            : editingId !== null
              ? 'Update Product'
              : 'Add Product'}
        </button>

        {editingId !== null && (
          <button
            type="button"
            className="cancel-btn"
            onClick={resetForm}
            disabled={saving}
          >
            Cancel Edit
          </button>
        )}
      </form>

      <h3 className="admin-list-title">Manage Products</h3>

      <div className="admin-product-list">
        {products.length > 0 ? (
          products.map((product) => (
            <div className="admin-product" key={product.id}>
              <div>
                <strong>{product.name}</strong>
                <p>₹{product.price} | Stock: {product.stock}</p>
              </div>

              <div className="admin-actions">
                <button
                  type="button"
                  onClick={() => handleEdit(product)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => handleDelete(product.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No products available. Add your first product above.</p>
        )}
      </div>
    </section>
  )
}

export default AdminPanel
