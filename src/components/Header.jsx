
import { Link, NavLink } from 'react-router-dom'

function Header({ cartCount }) {
  return (
    <header>
      <h1 className="logo">
        <Link to="/">My Store</Link>
      </h1>

      <nav>
        <NavLink to="/" end>Home</NavLink>
        <Link to="/#products">Products</Link>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/orders">My Orders</NavLink>
        <a href="#about">About</a>
      </nav>

      <Link to="/cart" className="cart-btn">
        Cart ({cartCount})
      </Link>
    </header>
  )
}

export default Header
