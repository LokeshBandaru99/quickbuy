import { Link, useLocation, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import "../styles/navbar.css";

export default function Navbar() {
  const { isLoggedIn, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const location = useLocation();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  if (location.pathname === "/login") return null;

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    navigate(`/products?search=${value}`);
  };

  return (
    <div className="navbar">
      <div className="nav-left">
        <h2 className="logo">QuickBuy</h2>
      </div>

      <div className="nav-center">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={handleSearchChange}
          className="nav-search"
        />
      </div>

      <div className="nav-right">
        <Link to="/products">Products</Link>

        <Link to="/cart">
          Cart {cart.length > 0 && (
            <span className="cart-count">{cart.length}</span>
          )}
        </Link>

        {!isLoggedIn && <Link to="/login">Login</Link>}

        {isLoggedIn && (
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        )}
      </div>
    </div>
  );
}
