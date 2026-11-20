import { NavLink } from "react-router-dom";
import { useCart } from "../hooks/useCart.js";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";

function Header({}) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/");
  }
  const { count } = useCart();
  return (
    <header className="header">
      <h1 className="logo">CampusEats</h1>
      <nav className="nav">
        {user ? (
          <>
            <span className="user-name">
              Hi, {user.displayName || user.email}
            </span>
            <button type="button" className="link" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
        <NavLink to="/" end className="link">
          Vendors
        </NavLink>
        <NavLink to="/orders" className="link">
          My Orders
        </NavLink>
        <NavLink to="/cart" className="link cart">
          Cart <span className="badge">{count}</span>
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
