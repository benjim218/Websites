import React from 'react';

const Services = () => {
  const services = [
    {
      title: 'Web Design',
      description: 'Modern and responsive websites tailored to your brand.',
      icon: '🌐'
    },
    {
      title: 'Development',
      description: 'Fast and secure web applications built with the latest technologies.',
      icon: '💻'
    },
    {
      title: 'SEO Optimization',
      description: 'Improve your search engine ranking and reach more customers.',
      icon: '📈'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-secondary">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-4 text-primary">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
