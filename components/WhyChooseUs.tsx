
import React from 'react';
import { WHY_CHOOSE_US_ITEMS } from '../constants';

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 bg-slate-100">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">¿Por qué elegirnos?</h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-12">
          Tu salud y comodidad son nuestra prioridad. Descubre lo que nos hace diferentes.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_US_ITEMS.map((item) => (
            <div key={item.title} className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="flex justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">{item.title}</h3>
              <p className="text-slate-600 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
