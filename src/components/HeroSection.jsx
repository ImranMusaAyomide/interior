import React, { useState } from 'react';
import './HeroSection.css';
import BackgroundImg from '../assets/background-img.svg'
import LogoF from '../assets/logof.svg'

const HeroSection = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="hero-container">
      {/* Header Section */}
      <header className="header">
        <div className="header-content">
          {/* Logo */}
          <div className="logo">
            <img src={LogoF} alt="" />
          </div>

          {/* Navigation Menu */}
          <nav className={`nav-menu ${isMenuOpen ? 'nav-open' : ''}`}>
            <a href="#home" className="nav-link">Home</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#product" className="nav-link">Product</a>
            <a href="#collection" className="nav-link">Collection</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>

          {/* Right Side Icons */}
          <div className="header-icons">
            <button className="icon-btn">
              <span className="search-icon">🔍</span>
            </button>
            <button className="icon-btn">
              <span className="notification-icon">🔔</span>
            </button>
            <button className="login-btn">Login</button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Transform Your Home With Furniture that 
                Blends Design, Comfort ad Purpose.
              </h1>
              <p className="hero-subtitle">
                Discover FurniFine Curated pieces- where modern aesthetics meet lasting 
                quality, find betterment for your space ans your life style.
              </p>
              <button className="shop-now-btn">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;