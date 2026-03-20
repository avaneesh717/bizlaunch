import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Users,Globe, Layers, ShieldCheck, Zap, TrendingUp, PieChart, Target } from 'lucide-react';
import HomeServices from '../Home/components/HomeServices';
import CTABanner from '../Home/components/CTABanner';
import AnimatedBackground from '../../components/Shared/AnimatedBackground/AnimatedBackground';

const Services = () => {
  return (
    <div className="services-page">
      <section className="inner-hero">
        <AnimatedBackground />
        <div className="container grid-2" style={{ alignItems: 'center', position: 'relative', zIndex: 1 }}>
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 style={{ marginBottom: '1.5rem', color: 'white' }}>
              Our <span className="accent-text">Services</span>
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2rem' }}>
              Comprehensive business solutions powered by data and expertise.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}
          >
            <img src="/assets/tech_solutions_services_1774026660379.png" alt="Tech Solutions" />
          </motion.div>
        </div>
      </section>

      <HomeServices />

      <section className="section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Process & Methodology</h2>
            <p>How we deliver excellence to our clients every single time.</p>
          </div>
          <div className="grid-3">
            {[1, 2, 3, 4].map(step => (
              <div key={step} className="step-card" style={{ padding: '2rem', border: '1px solid #eee', borderRadius: '12px' }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--accent)', marginBottom: '1rem' }}>0{step}</div>
                <h4 style={{ marginBottom: '0.5rem' }}>Step {step} Title</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Detailed description of the process step and what the client can expect.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
};

export default Services;
