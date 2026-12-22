import React from 'react';
import CourseCard from './CourseCard.jsx';

const courses = [
  {
    name: 'Skin Care',
    description: 'Learn essential skin-care techniques and beauty treatments through practical learning.',
    topics: ['Facial', 'Clean-up', 'Bleaching', 'Waxing'],
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=82',
  },
  {
    name: 'Hair Care',
    description: 'Develop hair-care and styling skills while learning different salon techniques.',
    topics: ['Hair Cut', 'Hair Style', 'Hair Spa', 'Hair Color'],
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=82',
  },
  {
    name: 'Makeup',
    description: 'Explore the art of makeup, from foundational techniques to beautiful bridal looks.',
    topics: ['Basic Makeup', 'Advanced Makeup', 'Bridal Makeup'],
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=82',
    featured: true,
  },
  {
    name: 'Nail Art',
    description: 'Learn nail enhancement and creative nail-design techniques.',
    topics: ['Nail Extension', 'Gel Polish', 'Nail Art'],
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=82',
  },
];

export default function Courses() {
  return (
    <section className="courses section section--ivory" id="courses">
      <div className="container">
        <div className="section-heading section-heading--center">
          <div className="eyebrow"><span className="eyebrow__line" /> Learn with Femina <span className="eyebrow__line" /></div>
          <h2>Explore Our Professional<br /><em>Beauty Courses</em></h2>
          <p>Learn new skills, discover your creativity and take your first step towards a career in the beauty industry.</p>
        </div>
        <div className="courses__grid">{courses.map((course, index) => <CourseCard course={course} index={index} key={course.name} />)}</div>
        <div className="courses__note"><span className="courses__note-mark">✳</span> Course details, fees and upcoming schedules are available directly from our team. <a href="#contact">Get in touch <span>↗</span></a></div>
      </div>
    </section>
  );
}
