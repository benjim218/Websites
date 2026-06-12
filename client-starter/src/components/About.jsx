import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2">
          <img 
            src="https://images.unsplash.com/photo-1522071823991-b19c065140bb?auto=format&fit=crop&q=80&w=2070" 
            alt="About Us" 
            className="rounded-2xl shadow-2xl"
          />
        </div>
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">About Northmark Studios</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            We are a team of dedicated professionals committed to delivering exceptional web solutions for small and medium businesses. Our mission is to help local tradespeople and service providers establish a strong online presence without the high agency costs.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            With years of experience in the industry, we understand the unique challenges businesses face in the digital age. That's why we focus on speed, responsiveness, and conversion-oriented design.
          </p>
          <ul className="space-y-4">
            <li className="flex items-center text-primary font-medium">
              <span className="text-secondary mr-2">✓</span> Fast Turnaround
            </li>
            <li className="flex items-center text-primary font-medium">
              <span className="text-secondary mr-2">✓</span> Transparent Pricing
            </li>
            <li className="flex items-center text-primary font-medium">
              <span className="text-secondary mr-2">✓</span> Personalized Support
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
