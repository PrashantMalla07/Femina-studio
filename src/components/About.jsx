import React from 'react';
import { Scissors, Sparkles, UsersRound, WandSparkles } from 'lucide-react';

const highlights = [
  { icon: Sparkles, text: 'Professional beauty environment' },
  { icon: WandSparkles, text: 'Multiple beauty training categories' },
  { icon: Scissors, text: 'Practical learning opportunities' },
  { icon: UsersRound, text: 'Salon and makeup services' },
];

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container about__layout">
        <div className="about__visual">
          <div className="about__image-main"><img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=85" alt="Bright, welcoming beauty salon interior" loading="lazy" /></div>
          <div className="about__image-accent"><img src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80" alt="Professional beauty portrait with polished makeup" loading="lazy" /></div>
          <div className="about__stamp"><span>F</span><small>FEMINA<br />BEAUTY STUDIO</small></div>
        </div>
        <div className="about__copy">
          <div className="eyebrow"><span className="eyebrow__line" /> The Femina experience</div>
          <h2>Welcome to Femina<br /><em>Salon &amp; Makeup Studio</em></h2>
          <p className="section-lead">At Femina Salon &amp; Makeup Studio, we believe beauty is an art and every individual has the potential to create something beautiful. We provide beauty services and practical beauty training opportunities for individuals who want to develop their skills and explore their creativity.</p>
          <div className="about__highlights">
            {highlights.map(({ icon: Icon, text }) => <div className="about__highlight" key={text}><Icon size={17} strokeWidth={1.6} /><span>{text}</span></div>)}
          </div>
          <a className="text-link" href="#courses">Discover our courses <span>↗</span></a>
        </div>
      </div>
    </section>
  );
}
