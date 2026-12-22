import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = [
  ["/", "Dashboard"],
  ["/products", "Products"],
  ["/suppliers", "Suppliers"],
  ["/stock", "Stock movements"],
];

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <aside className="sidebar">
      <div className="brand">StockWise</div>
      <nav>
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === "/"}>
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="who">
        <strong>{user?.name}</strong>
        <span>{user?.role}</span>
        <button className="btn ghost" onClick={logout}>Log out</button>
      </div>
    </aside>
  );
}
