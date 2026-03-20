import React from 'react';
import Hero from './components/Hero';
import HomeServices from './components/HomeServices';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import CTABanner from './components/CTABanner';

const Home = () => {
  return (
    <div className="home-page">
      <Hero />
      <HomeServices />
      <WhyChooseUs />
      <Testimonials />
      <CTABanner />
    </div>
  );
};

export default Home;
