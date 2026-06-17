import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon, Laptop, ArrowUpRight } from 'lucide-react';
import { personalData } from '../data';

interface NavbarProps {
  darkMode: boolean;
  onToggleTheme: () => void;
}

export default function Navbar({ darkMode, onToggleTheme }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active link tracking
      const scrollPosition = window.scrollY + 120;
      for (const link of navLinks) {
        const id = link.href.slice(1);
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const smoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.getElementById(targetId.slice(1));
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth',
      });
      setActiveSection(targetId.slice(1));
    }
  };

  return (
    <nav
      id="navbar-root"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        darkMode
          ? 'bg-slate-950/90 text-slate-100 border-slate-800/80 backdrop-blur-md shadow-lg shadow-black/20'
          : 'bg-white/95 text-slate-900 border-slate-200/80 backdrop-blur-md shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo / Brand Name in the Corner */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2"
          >
            <a
              id="navbar-brand-link"
              href="#home"
              onClick={(e) => smoothScroll(e, '#home')}
              className="flex items-center space-x-2.5 group focus:outline-none"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
                <Laptop className="w-5 h-5 animate-pulse" />
              </div>
              <div className="flex flex-col text-left">
                <span className={`font-display font-extrabold tracking-wide text-base sm:text-lg leading-none transition-colors ${
                  darkMode ? 'text-white group-hover:text-cyan-400' : 'text-slate-950 group-hover:text-purple-600'
                }`}>
                  {personalData.name}
                </span>
                <span className={`text-[9px] font-mono tracking-wider font-bold uppercase mt-1 transition-colors ${
                  darkMode ? 'text-cyan-400' : 'text-purple-600'
                }`}>
                  B.E. Computer Science
                </span>
              </div>
            </a>
          </motion.div>

          {/* Desktop Navigation Link Cluster */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  id={`navlink-desktop-${link.name.toLowerCase()}`}
                  key={link.name}
                  href={link.href}
                  onClick={(e) => smoothScroll(e, link.href)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold tracking-wider uppercase transition-all relative ${
                    isActive
                      ? darkMode
                        ? 'text-cyan-400 bg-cyan-500/5'
                        : 'text-purple-600 bg-purple-500/5'
                      : darkMode
                        ? 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                        : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className={`absolute bottom-0 left-3.5 right-3.5 h-0.5 rounded-full ${
                        darkMode ? 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]' : 'bg-purple-600'
                      }`}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}

            <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2" />

            {/* Dark & Light Theme Toggle button */}
            <motion.button
              id="theme-toggler-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onToggleTheme}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-850 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-800 dark:hover:text-slate-100 transition-colors focus:outline-none"
              aria-label="Toggle Theme Mode"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </motion.button>
          </div>

          {/* Handheld Menu triggers */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              id="theme-toggler-mobile"
              onClick={onToggleTheme}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-850 text-slate-600 dark:text-slate-400 focus:outline-none"
              aria-label="Toggle Theme Mode"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>
            
            <button
              id="mobile-menu-trigger"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-850 text-slate-600 dark:text-slate-400 focus:outline-none hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Toggle Mobile Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Slide Down */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu-tray"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className={`md:hidden px-4 pt-2 pb-6 space-y-1 border-t ${
              darkMode 
                ? 'bg-slate-950/95 border-slate-800/60 text-slate-100' 
                : 'bg-white/95 border-slate-200/65 text-slate-900'
            }`}
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  id={`navlink-mobile-${link.name.toLowerCase()}`}
                  key={link.name}
                  href={link.href}
                  onClick={(e) => smoothScroll(e, link.href)}
                  className={`block px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider transition-all ${
                    isActive
                      ? darkMode
                        ? 'text-cyan-400 bg-cyan-900/40 border-l-4 border-cyan-400'
                        : 'text-purple-600 bg-purple-50 border-l-4 border-purple-600'
                      : darkMode
                        ? 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                        : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
