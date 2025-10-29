
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonios" className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Lo que dicen nuestros pacientes</h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-12">
          La satisfacción de nuestros pacientes es nuestra mejor carta de presentación.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.name} className="bg-slate-50 p-8 rounded-lg shadow-md flex flex-col items-center">
              <img src={testimonial.image} alt={testimonial.name} className="w-20 h-20 rounded-full mb-4 border-4 border-cyan-200" />
              <p className="text-slate-600 italic mb-4">"{testimonial.quote}"</p>
              <h4 className="font-bold text-slate-800">{testimonial.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
