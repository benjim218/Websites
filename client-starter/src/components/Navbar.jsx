import React from 'react';

const Navbar = ({ isMultiPage = false }) => {
  const links = [
    { name: 'Home', href: isMultiPage ? '/' : '#home' },
    { name: 'About', href: isMultiPage ? '/about' : '#about' },
    { name: 'Services', href: isMultiPage ? '/services' : '#services' },
    { name: 'Gallery', href: isMultiPage ? '/gallery' : '#gallery' },
    { name: 'Contact', href: isMultiPage ? '/contact' : '#contact' },
  ];

  return (
    <nav className="bg-primary text-white p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold tracking-tight">
          Northmark <span className="text-secondary">Studios</span>
        </div>
        <ul className="hidden md:flex space-x-8">
          {links.map((link) => (
            <li key={link.name}>
              <a href={link.href} className="hover:text-secondary transition-colors">
                {link.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="md:hidden">
          {/* Mobile menu button could go here */}
          <button className="text-white">Menu</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
