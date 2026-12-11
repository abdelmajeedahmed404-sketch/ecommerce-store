
import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'

import Header from './components/Header'
import ProductCard from './components/ProductCard'
import ProductDetails from './pages/ProductDetails'
import CartPage from './pages/CartPage'
import OrdersPage from './pages/OrdersPage'
import Dashboard from './pages/Dashboard'

import { products } from './data/products'
import './App.css'

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart')
    return savedCart ? JSON.parse(savedCart) : []
  })

  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem('orders')
    return savedOrders ? JSON.parse(savedOrders) : []
  })

  const [reviews, setReviews] = useState(() => {
    const savedReviews = localStorage.getItem('reviews')
    return savedReviews ? JSON.parse(savedReviews) : {}
  })

  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('All')
  const [sortOrder, setSortOrder] = useState('default')

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders))
  }, [orders])

  useEffect(() => {
    localStorage.setItem('reviews', JSON.stringify(reviews))
  }, [reviews])

  function addToCart(product) {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item.id === product.id
      )

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...previousCart, { ...product, quantity: 1 }]
    })
  }

  function removeFromCart(id) {
    setCart((previousCart) =>
      previousCart.filter((product) => product.id !== id)
    )
  }

  function updateQuantity(id, amount) {
    setCart((previousCart) =>
      previousCart
        .map((product) =>
          product.id === id
            ? { ...product, quantity: product.quantity + amount }
            : product
        )
        .filter((product) => product.quantity > 0)
    )
  }

  function placeOrder(customer) {
    if (cart.length === 0) return

    const newOrder = {
      id: Date.now(),
      customer,
      products: [...cart],
      total: cart.reduce(
        (sum, product) => sum + product.price * product.quantity,
        0
      ),
      date: new Date().toLocaleString(),
      status: 'Processing',
    }

    setOrders((previousOrders) => [...previousOrders, newOrder])
    setCart([])
  }

  function deleteOrder(id) {
    setOrders((previousOrders) =>
      previousOrders.filter((order) => order.id !== id)
    )
  }

  function updateOrderStatus(id, newStatus) {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === id
          ? { ...order, status: newStatus }
          : order
      )
    )
  }

  function addReview(productId, review) {
    setReviews((previousReviews) => ({
      ...previousReviews,
      [productId]: [
        ...(previousReviews[productId] || []),
        review,
      ],
    }))
  }

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase())

      const matchesCategory =
        category === 'All' || product.category === category

      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      if (sortOrder === 'low') return a.price - b.price
      if (sortOrder === 'high') return b.price - a.price
      return 0
    })

  return (
    <>
      <Header
        cartCount={cart.reduce(
          (sum, product) => sum + product.quantity,
          0
        )}
      />

      <Routes>
        <Route
          path="/"
          element={
            <main className="container">
              <h1>Our Products</h1>

              <div className="filters">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />

                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                >
                  <option value="All">All Categories</option>

                  {[...new Set(products.map((product) => product.category))]
                    .map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                </select>

                <select
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value)}
                >
                  <option value="default">Default Sorting</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                </select>
              </div>

              <div className="products-grid" id="products">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    addToCart={addToCart}
                  />
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <p className="no-products">
                  No products found.
                </p>
              )}
            </main>
          }
        />

        <Route
          path="/product/:id"
          element={
            <ProductDetails
              products={products}
              addToCart={addToCart}
              reviews={reviews}
              addReview={addReview}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <CartPage
              cart={cart}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
              placeOrder={placeOrder}
            />
          }
        />

        <Route
          path="/orders"
          element={
            <OrdersPage
              orders={orders}
              deleteOrder={deleteOrder}
              updateOrderStatus={updateOrderStatus}
            />
          }
        />

        <Route
          path="/dashboard"
          element={<Dashboard orders={orders} />}
        />
      </Routes>
    </>
  )
}

export default App
