import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Brand from './Brand.jsx';
import { openWhatsApp } from '../utils/whatsapp.js';

const links = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Our Courses', '#courses'],
  ['Services', '#services'],
  ['Contact', '#contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);
  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <Brand />
        <button className="nav__toggle" type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        <div className={`nav__content${open ? ' nav__content--open' : ''}`}>
          <div className="nav__links">
            {links.map(([label, href]) => <a href={href} key={href} onClick={closeMenu}>{label}</a>)}
          </div>
          <button className="button button--gold nav__cta" onClick={() => { closeMenu(); openWhatsApp(); }}>
            Enquire on WhatsApp <span aria-hidden="true">↗</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
