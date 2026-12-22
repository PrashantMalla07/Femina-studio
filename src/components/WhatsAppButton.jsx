import React from 'react';
import { MessageCircle } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp.js';

export default function WhatsAppButton() {
  const message = 'Namaste Femina Salon & Makeup Studio! I found your website and would like to make an enquiry.';
  return <button className="whatsapp-float" type="button" aria-label="Open WhatsApp enquiry" onClick={() => openWhatsApp(undefined, message)}><MessageCircle size={25} fill="currentColor" strokeWidth={1.4} /><span className="whatsapp-float__hint">Chat with Femina</span></button>;
}
