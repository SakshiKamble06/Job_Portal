import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        {/* Brand Logo */}
        <Link className="navbar-brand fw-bold fs-3 text-primary" to="/">
          JobConnect
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#jobNavbar"
          aria-controls="jobNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Menu */}
        <div className="collapse navbar-collapse" id="jobNavbar">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3">
            <li className="nav-item">
              <NavLink className="nav-link fw-semibold" to="/">
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link fw-semibold" to="/jobs">
                Find Jobs
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link fw-semibold" to="/dashboard">
                Dashboard
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link fw-semibold" to="/my-applications">
                My Applications
              </NavLink>
            </li>
               <li className="nav-item">
          <NavLink to="/admin/dashboard" className="nav-link fw-semibold">
            Admin Dashboard
          </NavLink>
         </li>
          </ul>
       
          {/* Authentication Buttons */}
          <div className="d-flex flex-column flex-lg-row gap-2">
            <Link to="/login" className="btn btn-outline-primary px-4">
              Login
            </Link>

            <Link to="/register" className="btn btn-primary px-4">
              Register
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
