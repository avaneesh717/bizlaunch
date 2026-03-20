import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            Biz<span>Launch</span>
          </Link>
          <p className="footer-desc">
            Providing smart solutions to grow your business. We help agencies and consultants scale with precision and technology.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Services</h4>
          <ul>
            <li><a href="#">Business Consulting</a></li>
            <li><a href="#">Financial Analysis</a></li>
            <li><a href="#">Marketing Strategy</a></li>
            <li><a href="#">Tech Implementation</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>
          <ul>
            <li><MapPin size={18} className="accent-text" /> 123 Business Ave, Suite 500</li>
            <li><Phone size={18} className="accent-text" /> +1 (555) 123-4567</li>
            <li><Mail size={18} className="accent-text" /> hello@bizlaunch.com</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>© {currentYear} BizLaunch Template – Built by Avaneesh</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
