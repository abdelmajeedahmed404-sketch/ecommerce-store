
import ReviewForm from './ReviewForm'

function ReviewsSection({ reviews, onAddReview }) {
  const averageRating =
    reviews.length === 0
      ? 0
      : reviews.reduce((sum, review) => sum + review.rating, 0) /
        reviews.length

  return (
    <section className="reviews-section">
      <h2>Customer Reviews</h2>

      <div className="reviews-summary">
        <h3>
          {averageRating.toFixed(1)} / 5
          <span className="review-stars"> ★</span>
        </h3>

        <p>{reviews.length} Customer Reviews</p>
      </div>

      <ReviewForm onSubmit={onAddReview} />

      <div className="reviews-list">
        {reviews.length === 0 ? (
          <p className="no-reviews">
            No reviews yet. Be the first to review this product!
          </p>
        ) : (
          reviews.map((review) => (
            <article className="review-card" key={review.id}>
              <div className="review-card-header">
                <div>
                  <strong>{review.name || 'Customer'}</strong>
                  <p className="review-date">{review.date}</p>
                </div>

                <span className="review-stars">
                  {'★'.repeat(review.rating)}
                  {'☆'.repeat(5 - review.rating)}
                </span>
              </div>

              <p className="review-comment">{review.comment}</p>
            </article>
          ))
        )}
      </div>
    </section>
  )
}

export default ReviewsSection
