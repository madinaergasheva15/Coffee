import React from "react";
import "./Hero.css";
import heroImg from "../assets/hero-coffee.png";

const Hero = ({ cartCount = 2 }) => {
  return (
    <section className="hero-section" id="home">
      <div className="container">
        <header className="navbar">
          <div className="logo">
            <span className="logo-icon">☕</span>
            <span className="logo-text">Coffee</span>
          </div>

          <nav className="nav-links">
            <a href="#home" className="nav-link active">Home</a>
            <a href="#about" className="nav-link">About Us</a>
            <a href="#menu" className="nav-link">Menu</a>
            <a href="#review" className="nav-link">Review</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>

          <div className="nav-actions">
            <button className="icon-btn" aria-label="Search">
              🔍
            </button>
            <button className="icon-btn cart-btn" aria-label="Cart">
              🛒
              <span className="cart-badge">{cartCount}</span>
            </button>
          </div>
        </header>

        <div className="hero-content">
          <div className="hero-text">
            <h1>Keep your dreams aroused with a cup of coffee.</h1>
            <p>
              The coffee ideas shared by these generators are not cool at all,
              as they are not a human being.
            </p>
            <button className="btn-primary">Buy Now</button>
          </div>

          <div className="hero-image">
            <img src={heroImg} alt="Splash coffee cup" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;