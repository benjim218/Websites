import React from 'react';

const Hero = ({ title, subtitle, ctaText, backgroundImage }) => {
  return (
    <section id="home" className="relative h-[80vh] flex items-center justify-center text-white">
      <div 
        className="absolute inset-0 bg-cover bg-center z-0" 
        style={{ backgroundImage: `url(${backgroundImage || 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=2070'})` }}
      >
        <div className="absolute inset-0 bg-black opacity-60"></div>
      </div>
      
      <div className="container mx-auto relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-down">
          {title || 'Your Business Name'}
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
          {subtitle || 'Helping your business reach its full potential with modern digital solutions.'}
        </p>
        <button className="bg-secondary hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105">
          {ctaText || 'Get Started'}
        </button>
      </div>
    </section>
  );
};

export default Hero;
