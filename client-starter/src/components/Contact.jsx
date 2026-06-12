import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">Contact Us</h2>
        <div className="bg-gray-50 p-8 md:p-12 rounded-2xl shadow-xl">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-primary font-medium mb-2">Name</label>
                <input 
                  type="text" 
                  className="w-full p-3 rounded-lg border border-gray-300 focus:border-secondary outline-none transition-colors"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block text-primary font-medium mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full p-3 rounded-lg border border-gray-300 focus:border-secondary outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-primary font-medium mb-2">Message</label>
              <textarea 
                rows="5"
                className="w-full p-3 rounded-lg border border-gray-300 focus:border-secondary outline-none transition-colors"
                placeholder="How can we help you?"
              ></textarea>
            </div>
            <button className="w-full bg-secondary hover:bg-blue-600 text-white font-bold py-4 rounded-lg transition-colors shadow-lg">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
