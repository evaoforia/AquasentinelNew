import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // Don't show header on login/register pages
  if (location.pathname === "/login" || location.pathname === "/register") {
    return null;
  }

  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <Link to="/" className="logo-link">
            <div className="logo">
              <div className="logo-icon">
                <div className="logo-segments">
                  <div className="segment segment-1"></div>
                  <div className="segment segment-2"></div>
                  <div className="segment segment-3"></div>
                  <div className="segment segment-4"></div>
                </div>
              </div>
            </div>
          </Link>

          <div className={`nav-menu ${isMenuOpen ? "nav-menu-open" : ""}`}>
            <ul className="nav-links">
              <li>
                <a href="#pricing">Pricing</a>
              </li>
              <li>
                <a href="#customers">Customers</a>
              </li>
              <li>
                <a href="#blog">Blog</a>
              </li>
              <li>
                <a href="#docs">Docs</a>
              </li>
              <li className="dropdown">
                <a href="#extra">Extra ▼</a>
              </li>
            </ul>
          </div>

          <div className="nav-actions">
            <Link to="/login" className="btn btn-secondary">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary">
              Register
            </Link>
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
