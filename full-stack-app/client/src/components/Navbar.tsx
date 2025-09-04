import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css"; // import CSS

const Navbar: React.FC = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-custom">
      {/* Brand Logo */}
      <NavLink className="navbar-brand d-flex align-items-center me-4" to="/">
        <img src="/image/logo2.png" alt="CarWorld Logo" />
      </NavLink>

      {/* Links */}
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <NavLink className="nav-link" to="/">
              <img src="/image/home.png" alt="Home" />
              Home
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link" to="/buy">
              <img src="/image/buy.png" alt="Buy" />
              Buy Car
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link" to="/sell">
              <img src="/image/sell.png" alt="Sell" />
              Sell Car
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link" to="/compare">
              <img src="/image/compare.png" alt="Compare" />
              Compare
            </NavLink>
          </li>

          <div className="auth-links">
            <NavLink to="/login" className="nav-link">
              Login / Signup
            </NavLink>
          </div>
        </ul>
        {/* Profile in top-right corner */}
        {/* <ul className="navbar-nav profile-section">
          <li className="nav-item">
            <NavLink className="nav-link" to="/profile">
              <img src="/image/profile.png" alt="Profile" />
              Profile
            </NavLink>
          </li>
        </ul> */}

        <div className="profile-icon">
          <NavLink to="/profile">
            <img src="/image/profile.png" alt="Profile" />
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
