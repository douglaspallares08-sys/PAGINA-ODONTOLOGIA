
import React, { useState } from 'react';
import { NAV_LINKS } from '../constants';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#inicio" className="text-2xl font-bold text-cyan-700">
          Dr. Nelson González
        </a>
        
        <nav className="hidden md:flex items-center space-x-6">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="text-slate-600 hover:text-cyan-600 transition-colors duration-300">
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contacto" className="hidden md:inline-block bg-cyan-600 text-white px-6 py-2 rounded-full hover:bg-cyan-700 transition-all duration-300 shadow">
          Agendar Cita
        </a>

        <button
          className="md:hidden z-50"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`absolute top-full left-0 w-full bg-white shadow-md md:hidden transition-transform duration-300 ease-in-out ${isMenuOpen ? 'transform translate-y-0' : 'transform -translate-y-full pointer-events-none'}`}>
        <nav className="flex flex-col items-center p-4">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className="py-3 text-lg text-slate-600 hover:text-cyan-600"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a 
            href="#contacto" 
            className="mt-4 bg-cyan-600 text-white px-8 py-3 rounded-full hover:bg-cyan-700 transition-colors duration-300"
            onClick={() => setIsMenuOpen(false)}
          >
            Agendar Cita
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
