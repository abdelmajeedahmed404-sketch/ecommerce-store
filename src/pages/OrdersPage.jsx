
import { useState } from 'react'

function OrdersPage({ orders, deleteOrder, updateOrderStatus }) {
  const [expandedOrder, setExpandedOrder] = useState(null)

  function toggleDetails(orderId) {
    setExpandedOrder((previous) =>
      previous === orderId ? null : orderId
    )
  }

  function handleDelete(orderId) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this order?'
    )

    if (confirmed) {
      deleteOrder(orderId)
    }
  }

  if (orders.length === 0) {
    return (
      <div className="orders-page">
        <div className="orders-empty">
          <h2>No Orders Yet</h2>
          <p>Your orders will appear here after checkout.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="orders-page">
      <h1 className="orders-heading">My Orders</h1>

      <div className="orders-list">
        {orders.map((order) => (
          <div className="order-card" key={order.id}>
            <div className="order-header">
              <div>
                <p className="order-label">Order ID</p>
                <h3>#{order.id}</h3>
              </div>

              <span className={`order-status status-${order.status?.toLowerCase()}`}>
                {order.status}
              </span>
            </div>

            <div className="order-meta">
              <p>Date: {order.date}</p>
              <p>Products: {order.products.length}</p>
            </div>

            <div className="order-summary">
              <h3>Total: ${Number(order.total).toFixed(2)}</h3>

              <button
                className="details-btn"
                onClick={() => toggleDetails(order.id)}
              >
                {expandedOrder === order.id
                  ? 'Hide Details'
                  : 'View Details'}
              </button>
            </div>

            <div className="order-status-control">
              <label>Update Order Status:</label>

              <select
                value={order.status}
                onChange={(event) =>
                  updateOrderStatus(order.id, event.target.value)
                }
              >
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>

            {expandedOrder === order.id && (
              <div className="order-details">
                <h3>Customer Information</h3>

                <div className="customer-info">
                  <p>
                    <strong>Name:</strong>{' '}
                    {order.customer?.name || 'Not available'}
                  </p>

                  <p>
                    <strong>Email:</strong>{' '}
                    {order.customer?.email || 'Not available'}
                  </p>

                  <p>
                    <strong>Phone:</strong>{' '}
                    {order.customer?.phone || 'Not available'}
                  </p>

                  <p>
                    <strong>Address:</strong>{' '}
                    {order.customer?.address || 'Not available'}
                  </p>
                </div>

                <hr />

                <h3>Ordered Products</h3>

                {order.products.map((product) => (
                  <div className="order-product" key={product.id}>
                    <img src={product.image} alt={product.name} />

                    <div>
                      <h4>{product.name}</h4>
                      <p>Quantity: {product.quantity}</p>
                      <p>
                        Price: $
                        {(product.price * product.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button
              className="delete-order-btn"
              onClick={() => handleDelete(order.id)}
            >
              Delete Order
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default OrdersPage
