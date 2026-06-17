import { Mail, MapPin, Phone, Github, Linkedin, ArrowUpRight, Sparkles } from 'lucide-react';
import { personalData } from '../data';

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-transparent border-t border-slate-900/10 text-slate-100 relative overflow-hidden"
    >
      {/* Dynamic background lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.015),transparent_70%)] pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 w-full font-sans">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono rounded-full uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5" />
            <span>CONNECT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white uppercase">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Touch</span>
          </h2>
          <div className="w-12 h-[2px] bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full" />
        </div>

        {/* Cohesive Center-Aligned Contact Card */}
        <div 
          className="bg-slate-900/40 border border-slate-800/80 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-md space-y-8 relative overflow-hidden group hover:border-slate-700/60 transition-colors"
          id="contact-center-card"
        >
          {/* Subtle decoration accent bar */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-purple-500/20 via-cyan-400/40 to-indigo-500/20" />

          <div className="text-center space-y-4 max-w-lg mx-auto">
            <h3 className="text-lg sm:text-xl font-display font-bold text-white capitalize">
              Let's discuss academic projects & web development opportunities!
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
              I am interested in learning Web Development internship tasks, software construction, and building interactive client responsive systems. Correspondence is checked daily.
            </p>
          </div>

          {/* Grid list representing direct connection channels */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-b border-slate-800/60 py-6" id="contact-channels-row">
            
            {/* Email Channel */}
            <a 
              href={`mailto:${personalData.email}`}
              className="flex flex-col items-center text-center p-4 bg-slate-950/50 border border-slate-850/60 rounded-2xl hover:border-purple-500/30 hover:bg-slate-950 transition-all group/item"
            >
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-purple-400 mb-3 group-hover/item:scale-105 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block mb-1">Send Email</span>
              <span className="text-xs font-semibold text-slate-300 hover:text-white transition-colors break-all">
                {personalData.email}
              </span>
            </a>

            {/* Geographical location */}
            <div className="flex flex-col items-center text-center p-4 bg-slate-950/50 border border-slate-850/60 rounded-2xl">
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-cyan-400 mb-3">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block mb-1">Operational Base</span>
              <span className="text-xs font-semibold text-slate-300">
                {personalData.location}
              </span>
            </div>

            {/* Direct Cellular Phone */}
            <a 
              href={`tel:${personalData.phone}`}
              className="flex flex-col items-center text-center p-4 bg-slate-950/50 border border-slate-850/60 rounded-2xl hover:border-indigo-500/30 hover:bg-slate-950 transition-all group/item"
            >
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-indigo-400 mb-3 group-hover/item:scale-105 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block mb-1">Direct Call</span>
              <span className="text-xs font-semibold text-slate-300 hover:text-white transition-colors">
                {personalData.phone}
              </span>
            </a>

          </div>

          {/* Social connections and developer bookmarks */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="flex items-center space-x-1 px-3 py-1 bg-cyan-500/5 border border-cyan-500/10 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span className="text-[10px] font-mono text-cyan-400">Open to collaboration opportunities</span>
            </div>

            <div className="flex items-center space-x-3 w-full sm:w-auto justify-center">
              <a
                id="contact-git-link"
                href={personalData.github}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-slate-950 border border-slate-850 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:border-purple-500/35 transition-all flex items-center gap-1.5"
              >
                <Github className="w-3.5 h-3.5 text-purple-400" />
                GitHub
                <ArrowUpRight className="w-3 h-3 text-slate-600" />
              </a>
              <a
                id="contact-linkedin-link"
                href={personalData.linkedin}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-slate-950 border border-slate-850 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:border-cyan-500/35 transition-all flex items-center gap-1.5"
              >
                <Linkedin className="w-3.5 h-3.5 text-cyan-400" />
                LinkedIn
                <ArrowUpRight className="w-3 h-3 text-slate-600" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
