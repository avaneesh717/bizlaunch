import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import './WhyChooseUs.css';

const points = [
  {
    title: 'Expert Advisors',
    desc: 'Our team consists of industry veterans with decades of collective experience.'
  },
  {
    title: 'Tailored Solutions',
    desc: 'We don\'t believe in one-size-fits-all. Every strategy is built specifically for you.'
  },
  {
    title: 'Proven Track Record',
    desc: 'Over 500 successful project deliveries and highly satisfied long-term clients.'
  },
  {
    title: '24/7 Premium Support',
    desc: 'Our dedicated support team is always available to help you navigate challenges.'
  }
];

const WhyChooseUs = () => {
  return (
    <section className="section why-choose-us">
      <div className="container wcu-container">
        <div className="wcu-image">
           <div className="placeholder-large">
              <div className="floating-stat">
                <h3>98%</h3>
                <p>Satisfaction</p>
              </div>
           </div>
        </div>

        <div className="wcu-content">
          <span className="accent-text">Why Choose Us</span>
          <h2>Focused on Your <span className="accent-text">Success</span></h2>
          <p>
            We combine deep industry knowledge with innovative technology to deliver results that matter. Our commitment to excellence is what sets us apart.
          </p>

          <div className="points-list">
            {points.map((point, index) => (
              <motion.div 
                key={index} 
                className="point-item"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="point-icon">
                  <CheckCircle2 size={24} />
                </div>
                <div className="point-text">
                  <h4>{point.title}</h4>
                  <p>{point.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
