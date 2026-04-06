import React from 'react';
import './Footer.css';

const footerLinks = {
  Product: ['Features', 'Pricing', 'API Docs', 'Changelog', 'Status'],
  Company: ['About Us', 'Blog', 'Careers', 'Press Kit', 'Contact'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'],
  Resources: ['Documentation', 'Community', 'Support', 'Webinars'],
};

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="/" className="footer-logo">
              <span className="logo-icon">⚡</span>
              <span>Energex<span className="logo-dot">.world</span></span>
            </a>
            <p className="footer-tagline">
              The intelligent energy exchange platform connecting markets,
              producers, and buyers worldwide.
            </p>
            <div className="footer-social">
              {['𝕏', 'in', 'f', '▶'].map((icon, i) => (
                <a key={i} href="#" className="social-btn" aria-label="Social link">{icon}</a>
              ))}
            </div>
          </div>

          <div className="footer-links">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="footer-col">
                <h4 className="footer-col-title">{category}</h4>
                <ul>
                  {links.map((link, i) => (
                    <li key={i}><a href="#">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} Energex.world. All rights reserved.
          </p>
          <div className="footer-badges">
            <span className="badge">SOC 2 Certified</span>
            <span className="badge">ISO 27001</span>
            <span className="badge">GDPR Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
