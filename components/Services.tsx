
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="servicios" className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Nuestros Servicios</h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-12">
          Ofrecemos una amplia gama de tratamientos dentales para cubrir todas tus necesidades y asegurar una salud bucal óptima.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div key={service.title} className="bg-slate-50 p-8 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-left">
              <div className="text-cyan-600 mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">{service.title}</h3>
              <p className="text-slate-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
