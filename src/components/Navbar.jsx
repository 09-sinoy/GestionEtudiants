import { Link, NavLink } from "react-router";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark px-3 mb-4 rounded">
      <Link className="navbar-brand" to="/">
        🌐 Users App
      </Link>

      <ul className="navbar-nav flex-row gap-3 ms-auto">
        <li className="nav-item">
          <NavLink
            end
            to="/"
            className={({ isActive }) =>
              `nav-link ${isActive ? "active text-white fw-semibold" : "text-white-50"}`
            }
          >
            Accueil
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink
            to="/fetch"
            className={({ isActive }) =>
              `nav-link ${isActive ? "active text-white fw-semibold" : "text-white-50"}`
            }
          >
            Users (fetch)
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink
            to="/axios"
            className={({ isActive }) =>
              `nav-link ${isActive ? "active text-white fw-semibold" : "text-white-50"}`
            }
          >
            Users (Axios)
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}