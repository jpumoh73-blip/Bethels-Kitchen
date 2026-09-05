import { Link, NavLink } from "react-router-dom";
import { FaShoppingCart, FaBars } from "react-icons/fa";
import { useState } from "react";
import { useCart } from "../context/CartContext";

import "../css/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { cartItems } = useCart();

  // Total quantity of all items in the cart
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <header className="navbar">
      <div className="container nav-container">
        <Link to="/" className="logo">
          Bethel's <span>Kitchen</span>
        </Link>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>

          <NavLink to="/menu" onClick={() => setMenuOpen(false)}>
            Menu
          </NavLink>

          <NavLink to="/gallery" onClick={() => setMenuOpen(false)}>
            Gallery
          </NavLink>

          <NavLink to="/about" onClick={() => setMenuOpen(false)}>
            About
          </NavLink>

          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </NavLink>
        </nav>

        <div className="nav-icons">
          <Link to="/cart" className="cart">
            <FaShoppingCart />
            <span>{cartCount}</span>
          </Link>

          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <FaBars />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;