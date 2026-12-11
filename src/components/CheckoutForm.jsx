
function CheckoutForm({ onSubmit, onCancel }) {
  function handleSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.target)

    const customer = {
      name: formData.get('name').trim(),
      email: formData.get('email').trim(),
      phone: formData.get('phone').trim(),
      address: formData.get('address').trim(),
    }

    onSubmit(customer)
  }

  return (
    <div className="checkout-form">
      <h2>Customer Information</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          required
        />

        <textarea
          name="address"
          placeholder="Delivery Address"
          required
        />

        <button type="submit">Confirm Order</button>

        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </form>
    </div>
  )
}

export default CheckoutForm
