import { useEffect, useState } from "react"
import { NavLink } from "react-router-dom"
import { useCart } from "./CreateCart"
import './Header.css'

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const { cartItems } = useCart()
  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false)
    }

    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", closeOnEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", closeOnEscape)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <NavLink className="brand" to="/" aria-label="Luma home">
          <span className="brand-mark">L</span>
          <span>LUMA</span>
        </NavLink>
        <button
          className={`mobile-menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        {menuOpen && (
          <button
            className="mobile-menu-backdrop is-open"
            type="button"
            aria-label="Close navigation"
            onClick={closeMenu}
          />
        )}
        <ul className={`nav-links${menuOpen ? ' is-open' : ''}`} id="mobile-navigation">
          <li><NavLink to="/" end onClick={closeMenu}>Home</NavLink></li>
          <li><NavLink to="/products" onClick={closeMenu}>Shop</NavLink></li>
          <li><NavLink to="/cart" onClick={closeMenu}>Cart</NavLink></li>
        </ul>
        <NavLink className="nav-cart" to="/cart" aria-label={`Cart with ${itemCount} items`}>
          <span aria-hidden="true">Bag</span>
          <span className="cart-count">{itemCount}</span>
        </NavLink>
      </nav>
    </header>
  )
}

export default Header