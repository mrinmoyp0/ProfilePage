import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import GlassCursor from './components/GlassCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Experience from './components/Experience';
import Publications from './components/Publications';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('velo-profile-theme') || 'bone';
    } catch {
      return 'bone';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('velo-profile-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'bone' ? 'noir' : 'bone'));
  };

  return (
    <div className="app">
      <GlassCursor />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <Hero />
      <Projects />
      <About />
      <Experience />
      <Publications />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
