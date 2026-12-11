
import { useState } from 'react'

function ReviewForm({ onSubmit }) {
  const [name, setName] = useState('')
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!name.trim() || !comment.trim()) return

    onSubmit({
      id: Date.now(),
      name: name.trim(),
      rating,
      comment: comment.trim(),
      date: new Date().toLocaleDateString(),
    })

    setName('')
    setRating(5)
    setComment('')
  }

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <h3>Write a Review</h3>

      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Your Name"
        required
      />

      <label>Your Rating</label>

      <div className="rating-input">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={star <= rating ? 'star active' : 'star'}
            onClick={() => setRating(star)}
            aria-label={`Rate ${star} stars`}
          >
            ★
          </button>
        ))}
      </div>

      <textarea
        value={comment}
        onChange={(event) => setComment(event.target.value)}
        placeholder="Share your experience..."
        rows="4"
        required
      />

      <button type="submit" className="submit-review">
        Submit Review
      </button>
    </form>
  )
}

export default ReviewForm
