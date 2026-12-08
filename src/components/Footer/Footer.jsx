import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="logo">
            <span className="logo-icon">☕</span>
            <span className="logo-text">Coffee</span>
          </div>
          <p className="footer-desc">
            Creating a catchy tagline coffee shop business growth.
          </p>
          <p className="footer-phone">📞 +8801742-527137</p>
        </div>

        <div className="footer-col">
          <h4>CATEGORIES</h4>
          <ul>
            <li><a href="#art">Ashley Szekeres Art</a></li>
            <li><a href="#merch">Merchandise</a></li>
            <li><a href="#gifts">Gift Certificates</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>INFORMATION</h4>
          <ul>
            <li><a href="#beans">Coffee Beans</a></li>
            <li><a href="#contact">Contact Us</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>FOLLOW US</h4>
          <div className="footer-socials">
            <a href="#twitter" aria-label="Twitter">𝕏</a>
            <a href="#facebook" aria-label="Facebook">f</a>
            <a href="#instagram" aria-label="Instagram">◎</a>
            <a href="#linkedin" aria-label="LinkedIn">in</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;