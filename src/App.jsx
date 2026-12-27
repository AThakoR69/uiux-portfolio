import React from 'react';
import AmbientBackground from './components/AmbientBackground/AmbientBackground';
import ScrollProgress from './components/ScrollProgress/ScrollProgress';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Tools from './components/Tools/Tools';
import CreativeBackground from './components/CreativeBackground/CreativeBackground';
import Projects from './components/Projects/Projects';
import Education from './components/Education/Education';
import Certifications from './components/Certifications/Certifications';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

export default function App() {
  return (
    <div className="app-shell">
      <ScrollProgress />
      <AmbientBackground />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Tools />
        <CreativeBackground />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
