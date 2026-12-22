import React from 'react';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp.js';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__grid container">
        <div className="hero__copy">
          <div className="eyebrow"><span className="eyebrow__line" /> Beauty Academy &amp; Studio <span className="eyebrow__location">Pokhara, Nepal</span></div>
          <h1>Master the Art of Beauty.<br /><em>Build Your Future.</em></h1>
          <p className="hero__intro">Discover your passion, develop professional beauty skills and turn your creativity into confidence at Femina Salon &amp; Makeup Studio.</p>
          <div className="hero__actions">
            <a className="button button--gold" href="#courses">Explore Our Courses <ArrowUpRight size={17} /></a>
            <button className="button button--outline" onClick={() => openWhatsApp()}>WhatsApp Enquiry</button>
          </div>
          <div className="hero__signature"><Sparkles size={16} strokeWidth={1.5} /><span>Learn. Practise. Create. Shine.</span></div>
        </div>
        <div className="hero__visual">
          <div className="hero__photo-frame">
            <img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=85" alt="Professional makeup products arranged for a beauty session" />
            <div className="hero__photo-shade" />
            <div className="hero__image-label"><span className="hero__label-number">01</span><span>Learn the craft<br /><strong>Shape your future</strong></span></div>
          </div>
          <div className="hero__seal" aria-label="Beauty begins with creativity"><span>BEAUTY</span><Sparkles size={18} /><span>BEGINS HERE</span></div>
          <span className="hero__decor hero__decor--top" aria-hidden="true">✳</span>
          <span className="hero__decor hero__decor--bottom" aria-hidden="true">✳</span>
        </div>
      </div>
      <a href="#about" className="hero__scroll"><span>Scroll to discover</span><ArrowDown size={15} /></a>
    </section>
  );
}
