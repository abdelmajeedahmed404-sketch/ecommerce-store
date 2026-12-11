
function Cart({ cart, removeFromCart, updateQuantity }) {
  return (
    <div className="cart">
      <h2>Shopping Cart</h2>

      {cart.map((product) => (
        <div className="cart-item" key={product.id}>
          <h3>{product.name}</h3>

          <p>${product.price}</p>

          <div className="quantity">
            <button onClick={() => updateQuantity(product.id, -1)}>
              -
            </button>

            <span>{product.quantity}</span>

            <button onClick={() => updateQuantity(product.id, 1)}>
              +
            </button>
          </div>

          <button onClick={() => removeFromCart(product.id)}>
            Remove
          </button>

          <p>
            Subtotal: ${product.price * product.quantity}
          </p>
        </div>
      ))}

      <h3>
        Total: ${
          cart.reduce(
            (sum, product) => sum + product.price * product.quantity,
            0
          )
        }
      </h3>
    </div>
  )
}

export default Cart
