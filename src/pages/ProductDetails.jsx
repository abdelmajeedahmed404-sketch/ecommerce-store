
import { Link, useParams } from 'react-router-dom'
import ReviewsSection from '../components/ReviewsSection'

function ProductDetails({
  products,
  addToCart,
  reviews,
  addReview,
}) {
  const { id } = useParams()

  const product = products.find(
    (item) => String(item.id) === id
  )

  if (!product) {
    return (
      <div className="product-details">
        <h2>Product Not Found</h2>
        <Link to="/">Back to Home</Link>
      </div>
    )
  }

  const productReviews = reviews[product.id] || []

  function handleAddReview(review) {
    addReview(product.id, review)
  }

  return (
    <main className="product-details">
      <div className="product-details-content">
        <img
          src={product.image}
          alt={product.name}
          className="product-details-image"
        />

        <div className="product-details-info">
          <p className="product-category">
            {product.category}
          </p>

          <h1>{product.name}</h1>

          <h2>${product.price.toFixed(2)}</h2>

          {product.description && (
            <p className="product-description">
              {product.description}
            </p>
          )}

          <button onClick={() => addToCart(product)}>
            Add To Cart
          </button>

          <Link to="/">Continue Shopping</Link>
        </div>
      </div>

      <ReviewsSection
        reviews={productReviews}
        onAddReview={handleAddReview}
      />
    </main>
  )
}

export default ProductDetails
