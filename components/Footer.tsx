import React from 'react';
import { NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold text-white mb-4">Dr. Nelson González</h3>
            <p className="max-w-md">
              Comprometidos con tu salud bucal, ofreciendo tratamientos de vanguardia en un ambiente de confianza y profesionalismo.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Navegación</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-cyan-400 transition-colors duration-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contacto</h3>
            <ul className="space-y-2">
              <li>
                <p>Bogotá, Colombia</p>
              </li>
              <li>
                <p>(+57) 310 123 4567</p>
              </li>
              <li>
                <p>info@drnelsongonzalez.com</p>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-700 pt-8 text-center text-slate-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Dr. Nelson González. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;