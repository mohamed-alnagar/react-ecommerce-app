import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { useState } from "react";

function Navbar({ cartItemsCount = 0 }) {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/search?q=${search}`);
      setSearch("");
      setMenuOpen(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="logo">
          My Store
        </Link>
      </div>

      <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </button>

      <form
        className={`navbar-search ${menuOpen ? "show" : ""}`}
        onSubmit={handleSearch}
      >
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className={`navbar-right ${menuOpen ? "show" : ""}`}>
        <Link to="/cart" onClick={() => setMenuOpen(false)}>
          🛒 Cart
          {cartItemsCount > 0 && (
            <span className="cart-count">{cartItemsCount}</span>
          )}
        </Link>

        <Link to="/login" onClick={() => setMenuOpen(false)}>
          Login
        </Link>

        <Link to="/register" onClick={() => setMenuOpen(false)}>
          Register
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
