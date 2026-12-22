import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp.js';

export default function CourseCard({ course, index }) {
  const message = `Namaste Femina Salon & Makeup Studio! I am interested in your ${course.name} Course. Please provide me with the course syllabus, fees, duration and upcoming class schedule.`;
  return (
    <article className={`course-card${course.featured ? ' course-card--featured' : ''}`} id={`course-${course.name.toLowerCase().replaceAll(' ', '-')}`}>
      <div className="course-card__image">
        <img src={course.image} alt={`${course.name} beauty course`} loading="lazy" />
        <span className="course-card__number">{String(index + 1).padStart(2, '0')}</span>
        <span className="course-card__image-tag">Beauty education</span>
      </div>
      <div className="course-card__body">
        <div className="course-card__title-line"><h3>{course.name}</h3><ArrowUpRight size={18} strokeWidth={1.5} /></div>
        <p>{course.description}</p>
        <ul className="course-card__topics">{course.topics.map(topic => <li key={topic}><Check size={13} />{topic}</li>)}</ul>
        <div className="course-card__foot"><span>Contact us for course details.</span><button type="button" onClick={() => openWhatsApp(undefined, message)}>Enquire about {course.name} <span>↗</span></button></div>
      </div>
    </article>
  );
}
