
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="sobre-nosotros" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Dr. Nelson González</h2>
            <p className="text-xl text-cyan-600 font-semibold mb-6">Odontólogo General y Especialista en Rehabilitación Oral</p>
            <p className="text-slate-600 mb-4 leading-relaxed">
              Con una profunda vocación por la salud y la estética dental, mi compromiso es ofrecer a cada paciente una atención de excelencia, basada en la confianza y la calidez humana.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Utilizamos tecnología avanzada y nos mantenemos en constante actualización para aplicar los tratamientos más innovadores y efectivos. Nuestro objetivo es devolverte la confianza para sonreír sin límites.
            </p>
            <a href="#contacto" className="bg-slate-800 text-white px-8 py-3 rounded-full hover:bg-slate-900 transition-colors duration-300">
              Conoce más
            </a>
          </div>
          <div className="flex justify-center">
            <img 
              src="https://picsum.photos/400/500?random=10" 
              alt="Dr. Nelson González" 
              className="rounded-lg shadow-2xl w-full max-w-sm object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
