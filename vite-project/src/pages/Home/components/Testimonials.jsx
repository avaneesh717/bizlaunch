import React from 'react';
import { Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Sarah Jenkins',
    role: 'CEO, TechFlow',
    content: 'BizLaunch transformed our operations. Their team is professional, innovative, and results-driven.',
    avatar: 'SJ'
  },
  {
    name: 'Michael Chen',
    role: 'Founder, Chen Consulting',
    content: 'The best investment we made this year. High quality service and amazing results.',
    avatar: 'MC'
  },
  {
    name: 'Emma Williams',
    role: 'Marketing Director',
    content: 'A truly premium experience. They understood our needs and delivered beyond expectations.',
    avatar: 'EW'
  }
];

const Testimonials = () => {
  return (
    <section className="section testimonials bg-off-white">
      <div className="container">
        <div className="section-header text-center">
          <span className="accent-text">Testimonials</span>
          <h2>What Our Clients Say</h2>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <motion.div 
              key={index} 
              className="testimonial-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="quote-icon"><Quote size={20} fill="currentColor" /></div>
              <p className="test-content">"{item.content}"</p>
              <div className="test-author">
                <div className="avatar">{item.avatar}</div>
                <div>
                  <h4 className="name">{item.name}</h4>
                  <p className="role">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
