// Footer.jsx
import React, { useState } from 'react';
import './Footer.css';
import Cards from '../assets/cards.svg';
const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    setEmail('');
    // Add your newsletter signup logic here
  };

  const footerLinks = {
    company: {
      title: 'Company',
      links: [
        { name: 'About Us', href: '#about' },
        { name: 'Careers', href: '#careers' },
        { name: 'Press', href: '#press' },
        { name: 'Blog', href: '#blog' }
      ]
    },
    support: {
      title: 'Support',
      links: [
        { name: 'Help Center', href: '#help' },
        { name: 'Contact Us', href: '#contact' },
        { name: 'Shipping Info', href: '#shipping' },
        { name: 'Returns', href: '#returns' }
      ]
    },
    legal: {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', href: '#privacy' },
        { name: 'Terms of Service', href: '#terms' },
        { name: 'Cookie Policy', href: '#cookies' },
        { name: 'Accessibility', href: '#accessibility' }
      ]
    }
  };

  return (
    <footer className="footer">
      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h2 className="newsletter-title">
                Build Your Home with a Comfortable Room
                by Using Our Interior
              </h2>
              <p className="newsletter-description">
                Lorem Ipsum is simply dummy text of the printing and typesetting 
                industry. Lorem Ipsum has been the industry's standard dummy.
              </p>
              <button className="shop-now-btn">Shop Now</button>
            </div>
            <div className="newsletter-image">
              <img src={Cards} alt="Comfortable interior room" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer Links */}
      <div className="footer-content">
        <div className="container">
          <div className="footer-grid">
            {/* Logo and Description */}
            <div className="footer-brand">
              <div className="footer-logo">
                <span className="logo-icon">🏠</span>
                <span className="logo-text">FurniFine</span>
              </div>
              <p className="footer-description">
                Transform your home with furniture that blends design, 
                comfort and purpose. Quality pieces for modern living.
              </p>
              <div className="social-links">
                <a href="#" className="social-link" aria-label="Facebook">
                  <span>📘</span>
                </a>
                <a href="#" className="social-link" aria-label="Twitter">
                  <span>🐦</span>
                </a>
                <a href="#" className="social-link" aria-label="Instagram">
                  <span>📷</span>
                </a>
                <a href="#" className="social-link" aria-label="LinkedIn">
                  <span>💼</span>
                </a>
              </div>
            </div>

            {/* Footer Links */}
            {Object.values(footerLinks).map((section) => (
              <div key={section.title} className="footer-column">
                <h4 className="footer-column-title">{section.title}</h4>
                <ul className="footer-links">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <a href={link.href} className="footer-link">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Newsletter Signup */}
            <div className="footer-newsletter">
              <h4 className="footer-column-title">Stay Updated</h4>
              <p className="newsletter-text">
                Subscribe to get updates on new collections and exclusive offers.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
                <div className="input-group">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="newsletter-input"
                    required
                  />
                  <button type="submit" className="newsletter-btn">
                    Subscribe
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p className="copyright">
              © 2024 FurniFine. All rights reserved.
            </p>
            <div className="footer-bottom-links">
              <a href="#privacy" className="footer-bottom-link">Privacy</a>
              <a href="#terms" className="footer-bottom-link">Terms</a>
              <a href="#sitemap" className="footer-bottom-link">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;