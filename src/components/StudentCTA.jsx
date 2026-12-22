import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp.js';

export default function StudentCTA() {
  const message = 'Namaste Femina Salon & Makeup Studio! I am interested in learning beauty skills. Please share details about available courses, fees and class schedules.';
  return (
    <section className="student-cta">
      <div className="student-cta__ornament student-cta__ornament--left" aria-hidden="true">✳</div>
      <div className="student-cta__inner container"><div className="eyebrow eyebrow--gold"><span className="eyebrow__line" /> Take your first step <span className="eyebrow__line" /></div><h2>Your Beauty Journey<br /><em>Starts Here.</em></h2><p>Interested in learning beauty skills? Contact Femina Salon &amp; Makeup Studio to learn more about available courses, fees and class schedules.</p><button className="button button--gold" onClick={() => openWhatsApp(undefined, message)}>Enquire for Classes on WhatsApp <ArrowUpRight size={17} /></button></div>
      <div className="student-cta__ornament student-cta__ornament--right" aria-hidden="true"><Sparkles size={80} strokeWidth={0.7} /></div>
    </section>
  );
}
