import { NavLink } from "react-router-dom";

export default function Nav() {
  const linkClass = ({ isActive }) =>
    "nav-link" + (isActive ? " active fw-bold" : "");

  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">
        <NavLink to="/" className="navbar-brand fw-bold">
          ⚡ Pokédex
        </NavLink>

        <ul className="navbar-nav flex-row gap-3">
          <li className="nav-item">
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/search" className={linkClass}>
              Recherche
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/types" className={linkClass}>
              Types
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}