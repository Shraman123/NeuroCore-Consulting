import React from 'react';
import TwitterIcon from './icons/TwitterIcon';
import LinkedInIcon from './icons/LinkedInIcon';

const Footer: React.FC = () => {
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-gray-900/50 border-t border-gray-800">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="text-center md:text-left">
            <a href="#home" className="text-xl font-bold tracking-wider">
              NeuroCore<span className="text-neuro-green">.</span>
            </a>
            <p className="text-sm text-gray-500 mt-1">Empowering Business with Strategic AI</p>
          </div>
          <div className="flex space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-400 hover:text-neuro-green transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="flex space-x-4">
            <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-neuro-green transform hover:scale-110 transition-all duration-300">
              <TwitterIcon className="w-6 h-6" />
            </a>
            <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-neuro-green transform hover:scale-110 transition-all duration-300">
              <LinkedInIcon className="w-6 h-6" />
            </a>
          </div>
        </div>
        <div className="text-center text-gray-500 mt-8 pt-8 border-t border-gray-800">
          <p>&copy; {new Date().getFullYear() + 1} NeuroCore Consulting. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;