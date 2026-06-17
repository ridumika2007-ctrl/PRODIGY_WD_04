import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Stats from './components/Stats';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import LoadingScreen from './components/LoadingScreen';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    try {
      // Default to premium dark theme as requested, but respect local cache
      const savedTheme = localStorage.getItem('ridumika-portfolio-theme');
      return savedTheme ? savedTheme === 'dark' : true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      try {
        localStorage.setItem('ridumika-portfolio-theme', 'dark');
      } catch (err) {
        console.warn('Storage saving failed', err);
      }
    } else {
      root.classList.remove('dark');
      try {
        localStorage.setItem('ridumika-portfolio-theme', 'light');
      } catch (err) {
        console.warn('Storage saving failed', err);
      }
    }
  }, [darkMode]);

  const handleToggleTheme = () => {
    setDarkMode(prev => !prev);
  };

  const handleLoaderComplete = () => {
    setLoading(false);
  };

  return (
    <>
      {/* 1. Terminal preloader screen */}
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen onComplete={handleLoaderComplete} />}
      </AnimatePresence>

      {/* 2. Main app wrapper */}
      <div
        id="app-theme-host"
        className={`min-h-screen relative font-sans transition-all duration-550 overflow-hidden ${
          darkMode 
            ? 'shining-navy-bg text-slate-100 darkSelection' 
            : 'shining-navy-bg-light text-slate-800'
        }`}
      >
        {/* Floating background particles */}
        <ParticleBackground darkMode={darkMode} />

        {/* Header/Navbar */}
        <Navbar darkMode={darkMode} onToggleTheme={handleToggleTheme} />

        {/* Sections layout with scroll effects */}
        <main className="relative z-10">
          <Hero />
          <About />
          <Stats />
          <Skills />
          <Projects />
          <Timeline />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}
