import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contacto" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Visítanos y Agenda tu Cita</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Estamos listos para atenderte. Contáctanos para resolver tus dudas o para programar tu próxima consulta.
          </p>
        </div>
        <div className="grid lg:grid-cols-2 gap-10">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Información de Contacto</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="mt-1 text-cyan-600"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg></div>
                <div>
                  <h4 className="font-semibold text-slate-700">Dirección</h4>
                  <p className="text-slate-600">Cra 86 No 6-37 Local 209, Centro Comercial Tintal Plaza, Bogotá, Colombia</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="mt-1 text-cyan-600"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg></div>
                <div>
                  <h4 className="font-semibold text-slate-700">Teléfono</h4>
                  <p className="text-slate-600">(+57) 310 123 4567</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="mt-1 text-cyan-600"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg></div>
                <div>
                  <h4 className="font-semibold text-slate-700">Email</h4>
                  <p className="text-slate-600">info@drnelsongonzalez.com</p>
                </div>
              </div>
               <div className="flex items-start space-x-4">
                <div className="mt-1 text-cyan-600"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div>
                <div>
                  <h4 className="font-semibold text-slate-700">Horario de Atención</h4>
                  <p className="text-slate-600">Lunes a Viernes: 9:00 - 18:00</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative rounded-lg shadow-lg overflow-hidden">
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d994.1973059819897!2d-74.1519780305599!3d4.63294343025211!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9c3189736c03%3A0x640b25d194098341!2sTintal%20Plaza%20Centro%20Comercial!5e0!3m2!1ses!2sco!4v1719353005511!5m2!1ses!2sco" 
                width="100%" 
                height="450" 
                style={{ border: 0 }} 
                allowFullScreen={true}
                loading="lazy"
                title="Mapa de ubicación del consultorio"
                className="pointer-events-none"
            ></iframe>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
              <div className="relative w-48 h-48 flex items-center justify-center">
                {/* Radar rings */}
                <div className="absolute inset-0 rounded-full border-2 border-cyan-400 animate-radar-pulse"></div>
                <div className="absolute inset-0 rounded-full border-2 border-cyan-400 animate-radar-pulse" style={{ animationDelay: '0.5s' }}></div>
                <div className="absolute inset-0 rounded-full border-2 border-cyan-400 animate-radar-pulse" style={{ animationDelay: '1s' }}></div>
                
                {/* Location Pin Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-cyan-500 drop-shadow-lg z-10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;