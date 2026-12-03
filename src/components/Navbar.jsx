import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Coffee, Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container nav-container">
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          <Coffee size={26} />
          <span>KapeCraft</span>
        </Link>

        <button
          className="mobile-menu-btn"
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/products" onClick={closeMenu}>
            Coffee & Gear
          </NavLink>
          <NavLink to="/contact" onClick={closeMenu}>
            Wholesale & Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}