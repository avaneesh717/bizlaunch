import React from 'react';
import { BarChart3, Users, Globe, Layers, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import './HomeServices.css';

const services = [
  {
    icon: <BarChart3 size={32} />,
    title: 'Business Strategy',
    desc: 'Custom roadmaps designed to help your business achieve its long-term goals and stay ahead of the competition.'
  },
  {
    icon: <Users size={32} />,
    title: 'Consulting',
    desc: 'Expert advice on operations, management, and organizational efficiency to streamline your workflow.'
  },
  {
    icon: <ShieldCheck size={32} />,
    title: 'Risk Management',
    desc: 'Protect your assets and ensure compliance with our comprehensive risk assessment and mitigation services.'
  },
  {
    icon: <Globe size={32} />,
    title: 'Global Expansion',
    desc: 'Scale your business across borders with our international market entry strategies and local expertise.'
  },
  {
    icon: <Layers size={32} />,
    title: 'Tech Integration',
    desc: 'Leverage the latest digital tools and automation to optimize your business processes and data management.'
  },
  {
    icon: <Zap size={32} />,
    title: 'Digital Marketing',
    desc: 'Drive growth and brand awareness through targeted digital campaigns and social media management.'
  }
];

const HomeServices = () => {
  return (
    <section className="section home-services bg-off-white">
      <div className="container">
        <div className="section-header text-center">
          <span className="accent-text fw-600">Our Services</span>
          <h2>The Solution Your Business Needs</h2>
          <p>We offer a comprehensive suite of services to help you scale efficiently.</p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              className="service-card"
              whileHover={{ translateY: -10 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeServices;
