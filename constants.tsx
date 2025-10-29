
import React from 'react';
import type { NavLink, Service, WhyChooseUsItem, Testimonial } from './types';

export const NAV_LINKS: NavLink[] = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#sobre-nosotros', label: 'Sobre Nosotros' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#contacto', label: 'Contacto' },
];

export const SERVICES: Service[] = [
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3" /></svg>,
    title: 'Odontología General',
    description: 'Atención dental integral para toda la familia. Prevención, diagnóstico y tratamiento de problemas bucales comunes.',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>,
    title: 'Rehabilitación Oral',
    description: 'Restauramos la función y estética de tu boca con soluciones personalizadas como coronas, puentes y prótesis.',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    title: 'Diseño de Sonrisa',
    description: 'Transformamos tu sonrisa combinando diferentes técnicas estéticas para lograr un resultado armónico y natural.',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM15 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2h-2zM15 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2h-2z" /></svg>,
    title: 'Implantes Dentales',
    description: 'Solución permanente y de apariencia natural para reemplazar dientes perdidos y recuperar tu sonrisa completa.',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
    title: 'Blanqueamiento Dental',
    description: 'Aclara el tono de tus dientes de forma segura y efectiva para una sonrisa más brillante y radiante.',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
    title: 'Ortodoncia',
    description: 'Corregimos la posición de los dientes y la mandíbula para mejorar la estética y la funcionalidad de tu mordida.',
  },
];

export const WHY_CHOOSE_US_ITEMS: WhyChooseUsItem[] = [
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21v-1a6 6 0 00-5.176-5.973" /></svg>,
    title: 'Profesionales Expertos',
    description: 'Nuestro equipo está altamente calificado y en constante formación para ofrecerte los mejores tratamientos.',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>,
    title: 'Tecnología de Punta',
    description: 'Utilizamos equipos de última generación para diagnósticos precisos y tratamientos más eficientes y cómodos.',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>,
    title: 'Atención Personalizada',
    description: 'Cada paciente es único. Diseñamos planes de tratamiento a medida según tus necesidades y objetivos.',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    title: 'Ambiente Confortable',
    description: 'Queremos que te sientas relajado y seguro. Nuestras instalaciones están diseñadas para tu comodidad.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
    {
        quote: '¡El mejor servicio! El Dr. González y su equipo son increíblemente profesionales y amables. Me sentí cómodo durante todo el proceso y el resultado de mi diseño de sonrisa superó mis expectativas.',
        name: 'Ana Pérez',
        image: 'https://picsum.photos/100/100?random=1',
    },
    {
        quote: 'Tenía mucho miedo de ir al dentista, pero aquí me hicieron sentir muy tranquilo. La tecnología que usan es impresionante y el trato es muy humano. ¡Totalmente recomendados!',
        name: 'Carlos Rodríguez',
        image: 'https://picsum.photos/100/100?random=2',
    },
    {
        quote: 'Me realicé un blanqueamiento dental y los resultados son fantásticos. El procedimiento fue rápido y sin dolor. El personal es muy atento y explica cada paso con claridad. ¡Volveré sin dudarlo!',
        name: 'Laura Gómez',
        image: 'https://picsum.photos/100/100?random=3',
    }
];
