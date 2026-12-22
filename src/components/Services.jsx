import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp.js';

const services = [
  { name: 'Skin Care', description: 'A little time for you, with thoughtful skin-care treatments.', topics: ['Facial', 'Clean-up', 'Bleaching', 'Waxing'], image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=82' },
  { name: 'Hair Care', description: 'Refresh your look with salon care, colour and styling.', topics: ['Hair Cut', 'Hair Style', 'Hair Spa', 'Hair Color'], image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=82' },
  { name: 'Makeup', description: 'Makeup for everyday moments, special occasions and bridal looks.', topics: ['Basic Makeup', 'Advanced Makeup', 'Bridal Makeup'], image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=82' },
  { name: 'Nail Art', description: 'Polished finishes and expressive nail details, made for you.', topics: ['Nail Extension', 'Gel Polish', 'Nail Art'], image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=82' },
];

export default function Services() {
  return (
    <section className="services section" id="services">
      <div className="container">
        <div className="services__top">
          <div className="section-heading"><div className="eyebrow"><span className="eyebrow__line" /> A moment for yourself</div><h2>Our Beauty<br /><em>Services</em></h2></div>
          <p>Enhance your beauty with professional salon care and styling. Ask us about a service or find a time that works for you.</p>
        </div>
        <div className="services__grid">{services.map(service => {
          const message = `Namaste Femina Salon! I would like to enquire about your ${service.name}. Please provide details and appointment availability.`;
          return <article className="service-card" key={service.name}>
            <div className="service-card__image"><img src={service.image} alt={`${service.name} at Femina Salon & Makeup Studio`} loading="lazy" /><span className="service-card__overlay" /></div>
            <div className="service-card__content"><div className="service-card__title"><h3>{service.name}</h3><ArrowUpRight size={18} /></div><p>{service.description}</p><div className="service-card__topics">{service.topics.map(topic => <span key={topic}>{topic}</span>)}</div><button type="button" onClick={() => openWhatsApp(undefined, message)}>Enquire about this service <span>↗</span></button></div>
          </article>;
        })}</div>
      </div>
    </section>
  );
}
