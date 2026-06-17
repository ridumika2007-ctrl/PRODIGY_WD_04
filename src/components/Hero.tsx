import heroImage from '../assets/images/profile_photo_1781693741926.jpg';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Github, Linkedin, Mail, ExternalLink, Download, ArrowRight, Sparkles } from 'lucide-react';
import { personalData, generateResumeText } from '../data';

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    "Web Developer",
    "React Developer",
    "Computer Science Student",
    "Problem Solver"
  ];

  const typingSpeed = 80;
  const deletingSpeed = 40;
  const holdDuration = 1200;

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullRole = roles[roleIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentFullRole.substring(0, typedText.length - 1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentFullRole.substring(0, typedText.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && typedText === currentFullRole) {
      timer = setTimeout(() => setIsDeleting(true), holdDuration);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  const handleDownloadResume = () => {
    try {
      const resumeContent = generateResumeText();
      const blob = new Blob([resumeContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Ridumika_S_Resume_2026.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error("Resume file download failed", e);
    }
  };

  const jumpToSection = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  // Image source path generated earlier by tool
  const profileImgPath = {heroImage}.heroImage;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden bg-transparent text-slate-100"
    >
      {/* Decorative Radial Grid Backgrounds */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35" />
      
      {/* Glowing Neon Blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-purple-600/10 blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl animate-pulse delay-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Info Left Column */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono tracking-wider uppercase"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Available for Internship & Projects</span>
            </motion.div>

            <div className="space-y-3">
              <motion.h4
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-lg md:text-xl font-mono text-cyan-400 font-semibold"
              >
                Hi, I'm
              </motion.h4>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white"
              >
                {personalData.name}
              </motion.h1>

              {/* Dynamic Animated Text Area */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="h-8 sm:h-10 text-lg sm:text-xl font-mono font-medium text-slate-300 flex items-center justify-center lg:justify-start"
              >
                <span className="text-slate-400 mr-2">I am a</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400 border-r-2 border-cyan-400 animate-typing pr-1">
                  {typedText}
                </span>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="max-w-xl text-sm sm:text-base text-slate-400 leading-relaxed font-sans"
            >
              {personalData.shortIntro}
            </motion.p>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 w-full sm:w-auto"
            >
              <button
                id="hero-view-projects-btn"
                onClick={() => jumpToSection('projects')}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-sm transition-all flex items-center justify-center gap-2 group shadow-lg shadow-indigo-500/20 active:scale-95 cursor-pointer"
              >
                View Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-contact-btn"
                onClick={() => jumpToSection('contact')}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-850 hover:border-slate-700 text-slate-200 font-medium text-sm transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
              >
                Contact Me
              </button>

              <button
                id="hero-download-resume-btn"
                onClick={handleDownloadResume}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/30 hover:border-purple-500/50 font-medium text-sm transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Resume CV
              </button>
            </motion.div>

            {/* Social media connections */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex items-center space-x-4 pt-4"
            >
              <a
                id="social-github-hero"
                href={personalData.github}
                target="_blank"
                rel="noreferrer"
                className="p-2 w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/30 text-slate-400 hover:text-cyan-400 transition-all flex items-center justify-center"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                id="social-linkedin-hero"
                href={personalData.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2 w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-purple-500/30 text-slate-400 hover:text-purple-400 transition-all flex items-center justify-center"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                id="social-mail-hero"
                href={`mailto:${personalData.email}`}
                className="p-2 w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/30 text-slate-400 hover:text-indigo-400 transition-all flex items-center justify-center"
                title="Email Me Directly"
              >
                <Mail className="w-4 h-4" />
              </a>
            </motion.div>

          </div>

          {/* Glowing Profiler Container Right Column */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96"
            >
              {/* Spinning visual neon circles */}
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 rounded-full animate-spin [animation-duration:15s] blur-md opacity-25" />
              <div className="absolute -inset-1.5 bg-gradient-to-bl from-cyan-400 via-purple-500 to-indigo-600 rounded-full opacity-60 blur-sm animate-pulse" />
              
              {/* Picture Shell */}
              <div className="absolute inset-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800 flex items-center justify-center shadow-2xl">
                <img
                  id="hero-profile-avatar"
                  src={profileImgPath}
                  alt={personalData.name}
                  className="w-full h-full object-cover select-none pointer-events-none"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    // Fallback to stylized abstract SVG if image path experiences loading problems
                    const target = e.currentTarget;
                    target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='%231e1e2f'><rect width='100' height='100'/><circle cx='50' cy='50' r='35' fill='none' stroke='%238b5cf6' stroke-width='2'/><text x='50' y='55' fill='%2306b6d4' font-family='monospace' font-size='18' text-anchor='middle'>R_S</text></svg>";
                  }}
                />
              </div>

              {/* Little Floating Tech Pills */}
              <div className="absolute bottom-6 -right-2 bg-slate-900/90 border border-slate-700/60 rounded-xl px-3.5 py-1.5 shadow-xl backdrop-blur-md flex items-center space-x-2 text-xs font-mono text-cyan-400 animate-bounce [animation-duration:3s]">
                <code className="text-[10px] text-purple-400 font-bold">&lt;React /&gt;</code>
              </div>

              <div className="absolute top-8 -left-4 bg-slate-900/90 border border-slate-700/60 rounded-xl px-3.5 py-1.5 shadow-xl backdrop-blur-md flex items-center space-x-2 text-xs font-mono text-purple-400 animate-bounce [animation-duration:4.5s]">
                <code className="text-[10px] text-cyan-400 font-bold">const user = "RIDUMIKA S";</code>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Down indicators */}
      <div 
        onClick={() => jumpToSection('about')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-500 hover:text-cyan-400 transition-colors cursor-pointer select-none group"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase">Explore Bio</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown className="w-4 h-4 text-purple-500 group-hover:text-cyan-400" />
        </motion.div>
      </div>
    </section>
  );
}
