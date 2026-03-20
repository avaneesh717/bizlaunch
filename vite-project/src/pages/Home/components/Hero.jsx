import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="badge">Next-Gen Business Solutions</span>
          <h1>Grow Your Business with <span className="accent-text">Smart Solutions</span></h1>
          <p>
            We provide cutting-edge consulting and digital strategies to help your agency or firm scale in the modern market. Precision. Technology. Results.
          </p>
          <div className="hero-btns">
            <Link to="/services" className="btn btn-primary">
              Get Started <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Contact Us
            </Link>
          </div>
        </motion.div>
        
        <motion.div 
          className="hero-image"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="image-wrapper">
            <img src="/assets/business_growth_hero_1774026619675.png" alt="Business Growth" className="main-hero-img" />
            <div className="floating-card c1">
              <div className="icon-box"><Play size={20} fill="currentColor" /></div>
              <div>
                <p>Growth</p>
                <strong>+124%</strong>
              </div>
            </div>
            <div className="floating-card c2">
              <p>Active Clients</p>
              <strong>850+</strong>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
