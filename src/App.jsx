import React from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Courses from './components/Courses.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import Services from './components/Services.jsx';
import StudentCTA from './components/StudentCTA.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';

export default function App() {
  return <><Navbar /><main><Hero /><About /><Courses /><WhyChooseUs /><Services /><StudentCTA /><Contact /></main><Footer /><WhatsAppButton /></>;
}
