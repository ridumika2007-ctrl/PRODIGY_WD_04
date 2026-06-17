import React, { useState, useEffect } from 'react';
import { ChevronUp, Github, Linkedin, Mail, Heart } from 'lucide-react';
import { personalData } from '../data';

export default function Footer() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      if (!showScroll && window.scrollY > 400) {
        setShowScroll(true);
      } else if (showScroll && window.scrollY <= 400) {
        setShowScroll(false);
      }
    };

    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, [showScroll]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(id);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer
      id="footer-root"
      className="bg-transparent border-t border-slate-900/10 text-slate-400 py-12 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center space-y-8">
        
        {/* Navigation block */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm font-medium">
          <a href="#home" onClick={(e) => handleLinkClick(e, 'home')} className="hover:text-purple-400 transition-colors">Home</a>
          <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:text-purple-400 transition-colors">About</a>
          <a href="#skills" onClick={(e) => handleLinkClick(e, 'skills')} className="hover:text-purple-400 transition-colors">Skills</a>
          <a href="#projects" onClick={(e) => handleLinkClick(e, 'projects')} className="hover:text-purple-400 transition-colors">Projects</a>
          <a href="#education" onClick={(e) => handleLinkClick(e, 'education')} className="hover:text-purple-400 transition-colors">Education</a>
          <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')} className="hover:text-purple-400 transition-colors">Contact</a>
        </div>

        {/* Social connections */}
        <div className="flex items-center space-x-4">
          <a
            id="footer-social-github"
            href={personalData.github}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-purple-500/20 transition-all flex items-center justify-center"
            title="GitHub Account"
          >
            <Github className="w-4.5 h-4.5" />
          </a>
          <a
            id="footer-social-linkedin"
            href={personalData.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-cyan-500/20 transition-all flex items-center justify-center"
            title="LinkedIn Account"
          >
            <Linkedin className="w-4.5 h-4.5" />
          </a>
          <a
            id="footer-social-mail"
            href={`mailto:${personalData.email}`}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-indigo-500/20 transition-all flex items-center justify-center"
            title="Mail Link"
          >
            <Mail className="w-4.5 h-4.5" />
          </a>
        </div>

        {/* Brand sign or separator */}
        <div className="w-16 h-px bg-slate-800" />

        {/* Copyright notice */}
        <div className="flex flex-col items-center justify-center text-center space-y-1.5 text-xs text-slate-500 font-mono">
          <p>© {currentYear} {personalData.name}. All Rights Reserved.</p>
        </div>

      </div>

      {/* Back to top dynamic button */}
      {showScroll && (
        <button
          id="back-to-top-trigger"
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 rounded-xl bg-purple-650/80 border border-purple-500/10 text-white shadow-2xl backdrop-blur-md hover:bg-purple-600 transition-all flex items-center justify-center z-40 active:scale-95 focus:outline-none"
          title="Scroll Back To Top"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
}
