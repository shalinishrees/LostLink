
import { Link, NavLink } from "react-router-dom";
import { Link2 } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav-content">

        <Link to="/" className="logo">
          <Link2 size={29} />
          LostLink
        </Link>

        <div className="nav-links">

          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/browse">
            Browse Items
          </NavLink>

          <NavLink to="/report/lost">
            Report Lost
          </NavLink>

          <NavLink to="/report/found">
            Report Found
          </NavLink>

          <NavLink to="/login">
            Login
          </NavLink>

          <Link to="/register" className="btn btn-primary">
            Register
          </Link>

        </div>
      </div>
    </nav>
  );
}
