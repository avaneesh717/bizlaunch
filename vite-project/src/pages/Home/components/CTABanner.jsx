import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './CTABanner.css';

const CTABanner = () => {
  return (
    <section className="section cta-banner">
      <div className="container">
        <motion.div 
          className="cta-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Let’s Build Something Great Together</h2>
          <p>Contact us today for a free consultation and let's discuss how we can help your business thrive.</p>
          <div className="cta-actions">
            <Link to="/services" className="btn btn-primary">Get Started</Link>
            <Link to="/contact" className="btn btn-outline">Contact Us</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABanner;
