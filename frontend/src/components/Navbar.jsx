
import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Link2 } from "lucide-react";

export default function Navbar() {

  const navigate = useNavigate();

  const [loggedIn, setLoggedIn] = useState(
    Boolean(localStorage.getItem("token"))
  );

  useEffect(() => {

    function updateAuth() {
      setLoggedIn(
        Boolean(localStorage.getItem("token"))
      );
    }

    window.addEventListener("auth-change", updateAuth);
    window.addEventListener("storage", updateAuth);

    return () => {
      window.removeEventListener("auth-change", updateAuth);
      window.removeEventListener("storage", updateAuth);
    };

  }, []);

  function handleLogout() {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.dispatchEvent(new Event("auth-change"));

    navigate("/login");
  }

  return (
    <nav className="navbar">

      <div className="container nav-content">

        <Link to="/" className="logo">
          <Link2 size={28} />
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

          {loggedIn ? (
            <>
              <NavLink to="/my-reports">
                My Reports
              </NavLink>

              <button
                className="btn btn-primary"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">
                Login
              </NavLink>

              <Link
                to="/register"
                className="btn btn-primary"
              >
                Register
              </Link>
            </>
          )}

        </div>
      </div>
    </nav>
  );
}
