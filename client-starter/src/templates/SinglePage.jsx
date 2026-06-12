import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Gallery from '../components/Gallery';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const SinglePage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero 
        title="Elevate Your Business Online" 
        subtitle="Custom-built websites designed to convert visitors into customers."
        ctaText="Request a Quote"
      />
      <About />
      <Services />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
};

export default SinglePage;
