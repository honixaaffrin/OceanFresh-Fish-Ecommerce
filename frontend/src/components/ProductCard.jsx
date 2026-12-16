
function ProductCard({ product }) {
  const imageUrl = product.image || ''

  return (
    <div className="product-card">
      <div className="product-image">
        <img
          src={imageUrl}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src =
              'https://placehold.co/600x400?text=Seafood+Image'
          }}
        />

        <span className={product.stock > 0 ? 'in-stock' : 'out-stock'}>
          {product.stock > 0 ? 'Available' : 'Out of Stock'}
        </span>
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>

        <h3>{product.name}</h3>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-bottom">
          <strong>
            ₹{Number(product.price).toLocaleString('en-IN')}
          </strong>

          <button
            type="button"
            disabled={product.stock <= 0}
          >
            {product.stock > 0 ? 'Add to Cart +' : 'Unavailable'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
