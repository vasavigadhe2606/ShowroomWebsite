import React from "react";
import { NavLink } from "react-router-dom";
import "./Footer.css";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left: Branding */}
        <div className="footer-brand">
          <img
            src="/image/logo2.png"
            alt="CarWorld Logo"
            className="footer-logo"
          />
          <p>© {new Date().getFullYear()} CarWorld. All rights reserved.</p>
        </div>

        {/* Center: Support & Info */}
        <div className="footer-links">
          <h4>Support & Info</h4>
          <ul>
            <li>
              <a href="tel:+123456789">
                <img src="/image/phone.png" alt="Phone" /> Call / WhatsApp
              </a>
            </li>
            <li>
              <NavLink to="/chat">
                <img src="/image/chat.png" alt="Chat" /> Chat Support
              </NavLink>
            </li>
            <li>
              <NavLink to="/faq">
                <img src="/image/faq.png" alt="FAQ" /> FAQs / Help
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Right: Auth */}
        <div className="footer-auth">
          <h4>Account</h4>
          <ul>
            <li>
              <NavLink to="/login">
                <img src="/image/login.png" alt="Login" /> Login / Signup
              </NavLink>
            </li>
            <li>
              <NavLink to="/profile">
                <img src="/image/profile.png" alt="Profile" /> Profile /
                Dashboard
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
