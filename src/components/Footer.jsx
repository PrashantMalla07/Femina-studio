import React from 'react';
import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import Brand from './Brand.jsx';
import { openWhatsApp } from '../utils/whatsapp.js';

const footerLinks = [['Home', '#home'], ['About Femina', '#about'], ['Our Courses', '#courses'], ['Salon Services', '#services'], ['Contact', '#contact']];
const courseLinks = [
  ['Skin Care', '#course-skin-care'],
  ['Hair Care', '#course-hair-care'],
  ['Makeup', '#course-makeup'],
  ['Nail Art', '#course-nail-art'],
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__main">
        <div className="footer__brand"><Brand footer /><p>A space to learn beauty, explore creativity and enjoy thoughtful salon care in Pokhara.</p><button className="footer__whatsapp" onClick={() => openWhatsApp()}><MessageCircle size={17} /> Start a WhatsApp enquiry <ArrowUpRight size={15} /></button></div>
        <div className="footer__column"><h3>Quick links</h3>{footerLinks.map(([name, href]) => <a href={href} key={href}>{name}</a>)}</div>
        <div className="footer__column"><h3>Our courses</h3>{courseLinks.map(([name, href]) => <a href={href} key={name}>{name} <span>↗</span></a>)}</div>
        <div className="footer__column footer__contact"><h3>Find us</h3><p><MapPin size={15} /> Pokhara-3, Nadipur, Nepal.</p><a href="tel:+9779846028811"><Phone size={15} /> 9846028811</a><a href="tel:+9779846363572"><Phone size={15} /> 9846363572</a></div>
      </div>
      <div className="container footer__bottom"><span>© 2026 Femina Salon &amp; Makeup Studio. All Rights Reserved.</span><a href="#home">Back to top ↑</a></div>
    </footer>
  );
}
