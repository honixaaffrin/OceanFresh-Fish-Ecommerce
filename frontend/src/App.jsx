
import { useState, useEffect } from 'react'
import './App.css'
import ProductCard from './components/ProductCard'
import AdminPanel from './admin/AdminPanel'

const API_URL = 'http://localhost:5000/api/products'

function App() {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Load products from MongoDB
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Failed to load products')
        }

        const data = await response.json()

        setProducts(
          data.map((product) => ({
            ...product,
            id: product._id
          }))
        )
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const categories = ['All', 'Fresh Fish', 'Prawns', 'Crabs', 'Squid']

  // Search and category filter
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesCategory =
      selectedCategory === 'All' ||
      product.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  // Add product to MongoDB
  const addProduct = async (newProduct) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newProduct)
    })

    const savedProduct = await response.json()

    if (!response.ok) {
      throw new Error(savedProduct.message || 'Failed to add product')
    }

    setProducts((previousProducts) => [
      ...previousProducts,
      { ...savedProduct, id: savedProduct._id }
    ])
  }

  // Update product in MongoDB
  const updateProduct = async (id, updatedProduct) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(updatedProduct)
    })

    const savedProduct = await response.json()

    if (!response.ok) {
      throw new Error(savedProduct.message || 'Failed to update product')
    }

    setProducts((previousProducts) =>
      previousProducts.map((product) =>
        product.id === id
          ? { ...savedProduct, id: savedProduct._id }
          : product
      )
    )
  }

  // Delete product from MongoDB
  const deleteProduct = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    })

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.message || 'Failed to delete product')
    }

    setProducts((previousProducts) =>
      previousProducts.filter((product) => product.id !== id)
    )
  }

  return (
    <div className="app">
      <header className="navbar">
        <a href="/" className="logo">Ocean<span>Fresh</span></a>

        <nav>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#categories">Categories</a>
          <a href="#admin">Admin</a>
        </nav>

        <a href="#products" className="cart-btn">Your Cart</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">FRESH FROM THE OCEAN</p>
            <h1>Fresh Seafood.<br />Delivered to You.</h1>
            <p className="hero-description">
              Discover quality seafood, carefully selected and delivered
              fresh to your doorstep.
            </p>
            <a href="#products" className="shop-btn">Explore Products →</a>
          </div>
        </section>

        <section className="categories" id="categories">
          <p className="eyebrow">EXPLORE OUR COLLECTION</p>
          <h2>Shop by Category</h2>

          <div className="category-grid">
            {categories.slice(1).map((category, index) => (
              <button
                className="category-card"
                key={category}
                onClick={() => {
                  setSelectedCategory(category)
                  document.getElementById('products').scrollIntoView({
                    behavior: 'smooth'
                  })
                }}
              >
                {['🐟', '🦐', '🦀', '🦑'][index]}
                <h3>{category}</h3>
              </button>
            ))}
          </div>
        </section>

        <section className="products" id="products">
          <p className="eyebrow">HANDPICKED FOR YOU</p>
          <h2>Our Fresh Picks</h2>
          <p className="section-description">
            Fresh choices for delicious everyday meals.
          </p>

          <div className="product-controls">
            <input
              type="text"
              placeholder="Search seafood..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="product-grid">
            {loading ? (
              <p>Loading products...</p>
            ) : error ? (
              <p className="no-products">{error}</p>
            ) : filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <p className="no-products">No seafood products found.</p>
            )}
          </div>
        </section>

        <AdminPanel
          products={products}
          onAdd={addProduct}
          onUpdate={updateProduct}
          onDelete={deleteProduct}
        />
      </main>

      <footer id="about">
        <h2>OceanFresh</h2>
        <p>Freshness you can trust, quality you can taste.</p>
        <p>© 2026 OceanFresh. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
