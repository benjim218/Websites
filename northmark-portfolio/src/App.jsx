import React, { useState } from 'react';

const Navbar = () => (
  <nav className="bg-slate-900 text-white p-4 sticky top-0 z-50 shadow-md">
    <div className="container mx-auto flex justify-between items-center">
      <div className="flex items-center space-x-2">
        <img src="/northmark-logo.png" alt="Northmark Logo" className="w-10 h-10 rounded shadow-sm" />
        <span className="text-xl font-bold tracking-tight">Northmark <span className="text-blue-500">Studios</span></span>
      </div>
      <div className="hidden md:flex space-x-6 font-medium">
        <a href="#services" className="hover:text-blue-400 transition-colors">Services</a>
        <a href="#portfolio" className="hover:text-blue-400 transition-colors">Portfolio</a>
        <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
      </div>
      <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-all shadow-lg hover:shadow-blue-500/20">
        Get Started
      </button>
    </div>
  </nav>
);

const Hero = () => (
  <header className="bg-slate-900 text-white py-24 px-4 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
    </div>
    <div className="container mx-auto text-center relative z-10">
      <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
        Modern Websites for <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
          Local Businesses
        </span>
      </h1>
      <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
        We build fast, responsive, and SEO-optimized websites that help your business stand out—at a fraction of the cost.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-xl hover:shadow-blue-500/30">
          Start Your Project
        </a>
        <a href="#portfolio" className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all border border-slate-700">
          View Our Work
        </a>
      </div>
    </div>
  </header>
);

const Services = () => {
  const tiers = [
    {
      name: "Basic Brochure",
      price: "£249",
      description: "Perfect for simple business presence.",
      features: ["Single-page design", "Contact form", "Google Maps", "Essential SEO", "1 round of revisions"]
    },
    {
      name: "Multi-Page",
      price: "£499",
      description: "Most popular for growing businesses.",
      features: ["Up to 5 custom pages", "Enhanced SEO", "Speed optimization", "Social Media integration", "2 rounds of revisions"],
      popular: true
    },
    {
      name: "E-Commerce",
      price: "£849+",
      description: "Full-featured online store.",
      features: ["Secure payments (Stripe)", "Inventory management", "Unlimited products", "Advanced analytics", "Priority support"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Pricing Tiers</h2>
          <p className="text-slate-600 max-w-xl mx-auto">Transparent pricing with no hidden fees. Choose the plan that fits your business needs.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, idx) => (
            <div key={idx} className={`bg-white rounded-2xl shadow-xl overflow-hidden border ${tier.popular ? 'border-blue-500 ring-2 ring-blue-500/20 scale-105' : 'border-slate-200'}`}>
              {tier.popular && <div className="bg-blue-500 text-white text-center py-2 text-sm font-bold uppercase tracking-widest">Most Popular</div>}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{tier.name}</h3>
                <div className="text-4xl font-bold text-slate-900 mb-4">{tier.price}</div>
                <p className="text-slate-600 mb-6">{tier.description}</p>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((f, i) => (
                    <li key={i} className="flex items-center text-slate-700">
                      <svg className="w-5 h-5 text-emerald-500 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-4 rounded-xl font-bold transition-all ${tier.popular ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}>
                  Choose {tier.name}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    {
      title: "The Daily Grind",
      category: "Brochure Site",
      image: "/coffee-shop.png",
      description: "A cozy local coffee shop website featuring their menu and location."
    },
    {
      title: "Luxe Hair & Spa",
      category: "Multi-Page Site",
      image: "/salon.png",
      description: "Premium salon website with service listings and booking information."
    },
    {
      title: "Urban Threads",
      category: "E-Commerce",
      image: "/clothing-store.png",
      description: "Trendy street fashion store with a full product catalog and cart."
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Sample Mock Projects</h2>
          <p className="text-slate-600 max-w-xl mx-auto">Explore what we can build for your business.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((p, idx) => (
            <div key={idx} className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-slate-100">
              <div className="relative overflow-hidden aspect-square">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <p className="text-white font-medium">{p.description}</p>
                </div>
              </div>
              <div className="p-6">
                <span className="text-blue-600 text-sm font-bold uppercase tracking-widest">{p.category}</span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">{p.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="py-24 bg-slate-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Ready to transform your online presence?</h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Contact us today for a free consultation. Our team will help you find the best solution for your business.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="bg-blue-600/20 p-3 rounded-lg"><svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg></div>
                <span className="text-lg">hello@northmark.studios</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-emerald-600/20 p-3 rounded-lg"><svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg></div>
                <span className="text-lg">10 High Street, London, SW1A 1AA</span>
              </div>
            </div>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-2xl">
            {submitted ? (
              <div className="text-center py-12">
                <div className="bg-emerald-100 text-emerald-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                <p className="text-slate-600">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Name</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 p-3 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none" required />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Email</label>
                  <input type="email" className="w-full bg-slate-50 border border-slate-200 p-3 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none" required />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Message</label>
                  <textarea className="w-full bg-slate-50 border border-slate-200 p-3 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none h-32" required></textarea>
                </div>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 border-t border-slate-800 py-12 px-4 text-center text-slate-500">
    <div className="container mx-auto">
      <div className="flex items-center justify-center space-x-2 mb-6">
        <img src="/northmark-logo.png" alt="Northmark Logo" className="w-8 h-8 opacity-50 grayscale" />
        <span className="text-lg font-bold tracking-tight text-slate-400">Northmark Studios</span>
      </div>
      <p>&copy; 2024 Northmark Studios. All rights reserved.</p>
    </div>
  </footer>
);

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
