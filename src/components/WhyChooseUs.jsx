import React from 'react';
import { BookOpenCheck, HeartHandshake, Layers3, Palette } from 'lucide-react';

const features = [
  { icon: BookOpenCheck, number: '01', title: 'Practical Learning', copy: 'Learn beauty techniques through practical experience.' },
  { icon: Layers3, number: '02', title: 'Multiple Course Categories', copy: 'Explore skin care, hair care, makeup and nail art.' },
  { icon: Palette, number: '03', title: 'Develop Your Creativity', copy: 'Build confidence and develop your personal beauty skills.' },
  { icon: HeartHandshake, number: '04', title: 'Personal Enquiry Support', copy: 'Contact Femina directly for course information and guidance.' },
];

export default function WhyChooseUs() {
  return (
    <section className="why section section--dark">
      <div className="container">
        <div className="why__heading">
          <div><div className="eyebrow eyebrow--gold"><span className="eyebrow__line" /> Your next chapter</div><h2>Why Learn<br /><em>With Femina?</em></h2></div>
          <p>Bring your curiosity and creativity. We offer a welcoming space to explore beauty skills and find the areas that inspire you.</p>
        </div>
        <div className="why__grid">{features.map(({ icon: Icon, number, title, copy }) => <article className="why-card" key={number}><span className="why-card__number">{number}</span><span className="why-card__icon"><Icon size={23} strokeWidth={1.4} /></span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </div>
    </section>
  );
}
