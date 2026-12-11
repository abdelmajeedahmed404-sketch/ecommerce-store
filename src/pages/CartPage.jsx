
import { useState } from 'react'
import { Link } from 'react-router-dom'
import CheckoutForm from '../components/CheckoutForm'

function CartPage({ cart, removeFromCart, updateQuantity, placeOrder }) {
  const [showCheckout, setShowCheckout] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)

  const total = cart.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  )

  function handleCheckout(customer) {
    placeOrder(customer)
    setShowCheckout(false)
    setOrderPlaced(true)
  }

  if (orderPlaced) {
    return (
      <div className="cart-page">
        <div className="empty-cart">
          <h2>Order Placed Successfully!</h2>
          <p>Thank you for shopping with us.</p>

          <Link to="/" onClick={() => setOrderPlaced(false)}>
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  if (showCheckout) {
    return (
      <div className="cart-page">
        <h1>Checkout</h1>

        <div className="checkout-summary">
          <h3>Order Total: ${total.toFixed(2)}</h3>
        </div>

        <CheckoutForm
          onSubmit={handleCheckout}
          onCancel={() => setShowCheckout(false)}
        />
      </div>
    )
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your Cart Is Empty</h2>
          <Link to="/">Continue Shopping</Link>
        </div>
      ) : (
        <>
          {cart.map((product) => (
            <div className="cart-page-item" key={product.id}>
              <img src={product.image} alt={product.name} />

              <div className="cart-page-info">
                <h3>{product.name}</h3>
                <p>${product.price.toFixed(2)}</p>

                <div className="quantity">
                  <button onClick={() => updateQuantity(product.id, -1)}>
                    -
                  </button>

                  <span>{product.quantity}</span>

                  <button onClick={() => updateQuantity(product.id, 1)}>
                    +
                  </button>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(product.id)}
                >
                  Remove
                </button>
              </div>

              <h3>
                ${(product.price * product.quantity).toFixed(2)}
              </h3>
            </div>
          ))}

          <div className="cart-total">
            <h2>Total: ${total.toFixed(2)}</h2>

            <Link to="/">Continue Shopping</Link>

            <button onClick={() => setShowCheckout(true)}>
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default CartPage
