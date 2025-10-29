
import React from 'react';

export interface NavLink {
  href: string;
  label: string;
}

export interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface WhyChooseUsItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  json?: string;
}
