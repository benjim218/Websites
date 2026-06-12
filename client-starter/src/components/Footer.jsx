import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-primary text-gray-400 py-12">
      <div className="container mx-auto px-4 text-center">
        <div className="text-2xl font-bold text-white mb-6">
          Northmark <span className="text-secondary">Studios</span>
        </div>
        <p className="mb-8">Providing modern web solutions for the UK small and medium businesses.</p>
        <div className="flex justify-center space-x-6 mb-8">
          {/* Social links placeholder */}
          <a href="#" className="hover:text-white transition-colors">Facebook</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
        </div>
        <div className="border-t border-gray-800 pt-8">
          <p>&copy; {new Date().getFullYear()} Northmark Studios. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
