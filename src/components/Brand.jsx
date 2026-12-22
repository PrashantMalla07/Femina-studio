import React from 'react';
import feminaLogo from '../assets/femina-logo.png';

export default function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? ' brand--footer' : ''}`} href="#home" aria-label="Femina Salon & Makeup Studio home">
      <span className="brand__mark" aria-hidden="true"><img src={feminaLogo} alt="" /></span>
      <span className="brand__wording">
        <span className="brand__name">FEMINA</span>
        <span className="brand__descriptor">SALON &amp; MAKEUP STUDIO</span>
      </span>
    </a>
  );
}
