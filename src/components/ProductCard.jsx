
import { Link } from 'react-router-dom'

function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <Link
        to={`/product/${product.id}`}
        className="product-image-link"
      >
        <img src={product.image} alt={product.name} />
      </Link>

      <div className="product-info">
        <p className="product-category">{product.category}</p>

        <h3>
          <Link to={`/product/${product.id}`}>
            {product.name}
          </Link>
        </h3>

        <p className="product-price">
          ${product.price.toFixed(2)}
        </p>

        <div className="product-actions">
          <Link
            to={`/product/${product.id}`}
            className="view-product-btn"
          >
            View Details
          </Link>

          <button onClick={() => addToCart(product)}>
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
