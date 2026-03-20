import React from 'react';
import { motion } from 'framer-motion';
import WhyChooseUs from '../Home/components/WhyChooseUs';
import CTABanner from '../Home/components/CTABanner';
import AnimatedBackground from '../../components/Shared/AnimatedBackground/AnimatedBackground';

const About = () => {
  return (
    <div className="about-page">
      <section className="inner-hero">
        <AnimatedBackground />
        <div className="container text-center" style={{ position: 'relative', zIndex: 1 }}>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            About <span className="accent-text">Us</span>
          </motion.h1>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
            Learn more about our mission, our values, and the team behind BizLaunch.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <h2>Our Mission</h2>
            <p style={{ marginTop: '1.5rem', color: 'var(--text-main)', fontSize: '1.1rem' }}>
              To empower businesses with innovative strategies and technology, fostering growth and sustainable success in an ever-evolving global market.
            </p>
            <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>
              Founded in 2020, we have grown from a small consultancy to a full-service agency helping hundreds of clients worldwide. Our approach combined data-driven insights with creative problem solving.
            </p>
          </div>
          <div style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
            <img src="/assets/business_team_collaboration_1774026641120.png" alt="Our Team" />
          </div>
        </div>
      </section>

      <WhyChooseUs />

      <section className="section bg-off-white">
        <div className="container">
          <div className="section-header text-center">
            <h2>Our Values</h2>
          </div>
          <div className="grid-3" style={{ marginTop: '3rem' }}>
            {['Integrity', 'Innovation', 'Excellence'].map(value => (
              <div key={value} className="text-center" style={{ padding: '2rem' }}>
                <h3 style={{ color: 'var(--primary)' }}>{value}</h3>
                <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>We uphold the highest standards of {value.toLowerCase()} in everything we do for our clients.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
};

export default About;
