import React from 'react';
import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { openWhatsApp, WHATSAPP_NUMBERS } from '../utils/whatsapp.js';

const mapUrl = 'https://www.google.com/maps/search/?api=1&query=Femina+Salon+%26+Makeup+Studio%2C+Pokhara-3%2C+Nadipur';

export default function Contact() {
  return (
    <section className="contact section section--ivory" id="contact">
      <div className="container contact__layout">
        <div className="contact__intro"><div className="eyebrow"><span className="eyebrow__line" /> Visit or get in touch</div><h2>Get In Touch<br /><em>With Femina</em></h2><p>We would love to hear from you. Reach out directly for course information or salon appointment enquiries.</p><a className="contact__map-link" href={mapUrl} target="_blank" rel="noreferrer"><MapPin size={18} /> Find us in Nadipur <ArrowUpRight size={16} /></a></div>
        <div className="contact__card">
          <div className="contact__card-heading"><span className="contact__crown">♛</span><div><span className="contact__label">Come say hello</span><h3>FEMINA <span>SALON &amp; MAKEUP STUDIO</span></h3></div></div>
          <div className="contact__detail"><MapPin size={19} /><div><span>Our location</span><p>Pokhara-3, Nadipur, Nepal.</p></div></div>
          <div className="contact__detail"><Phone size={19} /><div><span>Call us</span><p><a href="tel:+9779846028811">9846028811</a><span className="contact__separator">/</span><a href="tel:+9779846363572">9846363572</a></p></div></div>
          <div className="contact__actions"><button className="button button--gold" onClick={() => openWhatsApp(WHATSAPP_NUMBERS.primary, 'Namaste Femina Salon & Makeup Studio! I would like to make an enquiry.') }><MessageCircle size={16} /> WhatsApp 9846028811</button><button className="button button--dark" onClick={() => openWhatsApp(WHATSAPP_NUMBERS.secondary, 'Namaste Femina Salon & Makeup Studio! I would like to make an enquiry.') }><MessageCircle size={16} /> WhatsApp 9846363572</button></div>
        </div>
      </div>
    </section>
  );
}
