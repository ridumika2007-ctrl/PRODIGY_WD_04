import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code, Github, ExternalLink, ArrowUpRight, FolderGit, Layout, Sliders, X, Sparkles } from 'lucide-react';
import { projectsData } from '../data';
import { Project } from '../types';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Frontend' | 'Fullstack'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['All', 'Frontend', 'Fullstack'];

  const filteredProjects = projectsData.filter((project) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Frontend') return project.category === 'Frontend';
    if (activeFilter === 'Fullstack') return project.category === 'Fullstack' || project.category === 'Backend';
    return true;
  });

  // Render a custom high-fidelity SVG graphic for each project id to act as its screenshot
  const renderProjectGraphic = (id: string) => {
    switch (id) {
      case 'landing-page':
        return (
          <svg className="w-full h-full text-slate-400 bg-slate-950 p-6" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="5" y="5" width="90" height="50" rx="3" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
            <rect x="5" y="5" width="90" height="8" fill="#1e293b" />
            <circle cx="9" cy="9" r="1.5" fill="#f1f5f9" />
            <circle cx="13" cy="9" r="1.5" fill="#f1f5f9" />
            <circle cx="17" cy="9" r="1.5" fill="#f1f5f9" />
            
            {/* Landing Hero mockup */}
            <text x="50" y="24" fill="#a78bfa" fontSize="4.5" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">MODERN DIGITAL EXCELLENCE</text>
            <text x="50" y="30" fill="#94a3b8" fontSize="2.5" fontFamily="sans-serif" textAnchor="middle">Transforming abstract software concepts into fluid websites.</text>
            
            {/* CTA button placeholder */}
            <rect x="42" y="34" width="16" height="5" rx="1" fill="#8b5cf6" />
            <text x="50" y="37.5" fill="#ffffff" fontSize="2.5" fontFamily="sans-serif" textAnchor="middle">Get Started</text>
            
            {/* Bento blocks below */}
            <rect x="15" y="43" width="20" height="8" rx="1" fill="#1e293b" stroke="#334155" strokeWidth="0.5" />
            <rect x="40" y="43" width="20" height="8" rx="1" fill="#1e293b" stroke="#334155" strokeWidth="0.5" />
            <rect x="65" y="43" width="20" height="8" rx="1" fill="#1e293b" stroke="#334155" strokeWidth="0.5" />
            <line x1="20" y1="47" x2="30" y2="47" stroke="#06b6d4" strokeWidth="1" />
            <line x1="45" y1="47" x2="55" y2="47" stroke="#8b5cf6" strokeWidth="1" />
            <line x1="70" y1="47" x2="80" y2="47" stroke="#3b82f6" strokeWidth="1" />
          </svg>
        );
      case 'stopwatch-app':
        return (
          <svg className="w-full h-full text-slate-400 bg-slate-950 p-6" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="60" fill="#0f172a" />
            {/* Circular stopwatch timer */}
            <circle cx="50" cy="30" r="22" stroke="#334155" strokeWidth="3" />
            <circle cx="50" cy="30" r="22" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="100" strokeDashoffset="35" strokeLinecap="round" />
            
            {/* Ticking needles */}
            <line x1="50" y1="30" x2="50" y2="15" stroke="#f43f5e" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="50" y1="30" x2="62" y2="35" stroke="#ffffff" strokeWidth="1" strokeLinecap="round" />
            <circle cx="50" cy="30" r="2.5" fill="#f43f5e" />
            
            {/* Digital Timer Text */}
            <rect x="35" y="38" width="30" height="8" rx="1.5" fill="#020617" stroke="#8b5cf6" strokeWidth="0.5" />
            <text x="50" y="43.5" fill="#8b5cf6" fontSize="4.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">00:45.32</text>
            
            {/* Push knobs */}
            <rect x="47" y="5" width="6" height="3" fill="#64748b" rx="0.5" />
            <circle cx="32" cy="14" r="2" fill="#64748b" />
            <circle cx="68" cy="14" r="2" fill="#64748b" />
            
            {/* Tiny track laps */}
            <text x="14" y="20" fill="#94a3b8" fontSize="2.5" fontFamily="monospace">LAP 1 - 00:15.10</text>
            <text x="14" y="25" fill="#94a3b8" fontSize="2.5" fontFamily="monospace">LAP 2 - 00:30.22</text>
          </svg>
        );
      case 'tic-tac-toe':
        return (
          <svg className="w-full h-full text-slate-400 bg-slate-950 p-6" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="60" fill="#0f172a" />
            
            {/* 3x3 play matrix */}
            <line x1="42" y1="12" x2="42" y2="48" stroke="#334155" strokeWidth="1.5" />
            <line x1="58" y1="12" x2="58" y2="48" stroke="#334155" strokeWidth="1.5" />
            <line x1="26" y1="24" x2="74" y2="24" stroke="#334155" strokeWidth="1.5" />
            <line x1="26" y1="36" x2="74" y2="36" stroke="#334155" strokeWidth="1.5" />
            
            {/* X-character and O-characters */}
            {/* Box (0,0) - X */}
            <line x1="30" y1="15" x2="38" y2="21" stroke="#06b6d4" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="38" y1="15" x2="30" y2="21" stroke="#06b6d4" strokeWidth="2.5" strokeLinecap="round" />
            
            {/* Box (1,1) - O */}
            <circle cx="50" cy="30" r="4.5" stroke="#ec4899" strokeWidth="2.5" fill="none" />
            
            {/* Box (0,2) - O */}
            <circle cx="66" cy="18" r="4.5" stroke="#ec4899" strokeWidth="2.5" fill="none" />

            {/* Box (2,0) - X */}
            <line x1="30" y1="39" x2="38" y2="45" stroke="#06b6d4" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="38" y1="39" x2="30" y2="45" stroke="#06b6d4" strokeWidth="2.5" strokeLinecap="round" />

            {/* Winner Strike Overlay */}
            <line x1="34" y1="14" x2="34" y2="46" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3" />
            <rect x="35" y="49" width="30" height="5" rx="1" fill="#10b981" opacity="0.9" />
            <text x="50" y="52.8" fill="#ffffff" fontSize="2.8" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">PLAYER X WINS!</text>
          </svg>
        );
      case 'contact-mgr':
        return (
          <svg className="w-full h-full text-slate-400 bg-slate-950 p-6" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="60" fill="#0f172a" />
            <rect x="5" y="5" width="90" height="50" rx="2" fill="#020617" stroke="#334155" strokeWidth="1" />
            
            {/* Left sidebar directory list */}
            <rect x="5" y="5" width="28" height="50" fill="#0b1329" />
            <line x1="33" y1="5" x2="33" y2="55" stroke="#334155" strokeWidth="0.5" />
            
            {/* Tiny mock contacts inside list */}
            <circle cx="12" cy="14" r="2.5" fill="#8b5cf6" />
            <rect x="17" y="12" width="12" height="2" rx="0.5" fill="#94a3b8" />
            <circle cx="12" cy="22" r="2.5" fill="#06b6d4" />
            <rect x="17" y="20" width="12" height="2" rx="0.5" fill="#94a3b8" />
            <circle cx="12" cy="30" r="2.5" fill="#ec4899" />
            <rect x="17" y="28" width="12" height="2" rx="0.5" fill="#94a3b8" />

            {/* Profile detail card on right */}
            <rect x="42" y="10" width="44" height="35" rx="1.5" fill="#0f172a" stroke="#1e293b" strokeWidth="0.8" />
            <circle cx="64" cy="20" r="5" fill="#8b5cf6" />
            <text x="64" y="28" fill="#ffffff" fontSize="3.5" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">Alex Johnson</text>
            <text x="64" y="32" fill="#64748b" fontSize="2.2" fontFamily="sans-serif" textAnchor="middle">alex@prodigy.net</text>
            
            {/* Details controls */}
            <rect x="48" y="36" width="12" height="4" rx="1" fill="#3b82f6" />
            <rect x="68" y="36" width="12" height="4" rx="1" fill="#ef4444" />
          </svg>
        );
      case 'product-extractor':
        return (
          <svg className="w-full h-full text-slate-400 bg-slate-950 p-6" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="60" fill="#0f172a" />
            <rect x="5" y="5" width="90" height="50" rx="2" fill="#020617" stroke="#1e293b" strokeWidth="1" />
            
            {/* Input URL field */}
            <rect x="12" y="11" width="60" height="6" rx="1" fill="#090d16" stroke="#8b5cf6" strokeWidth="0.5" />
            <text x="15" y="15" fill="#4b5563" fontSize="2.5" fontFamily="monospace">https://ecommerce.com/items/49591...</text>
            <rect x="75" y="11" width="13" height="6" rx="1" fill="#8b5cf6" />
            <text x="81.5" y="15" fill="#ffffff" fontSize="2.5" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">Scrape</text>

            {/* Excel structured extraction table below */}
            <rect x="12" y="22" width="76" height="26" rx="1" fill="#0f172a" stroke="#334155" strokeWidth="0.5" />
            <rect x="12" y="22" width="76" height="6" fill="#1e293b" />
            
            {/* Table headers */}
            <text x="18" y="26" fill="#ffffff" fontSize="2.4" fontFamily="monospace">ID</text>
            <text x="35" y="26" fill="#ffffff" fontSize="2.4" fontFamily="monospace">PRODUCT_NAME</text>
            <text x="68" y="26" fill="#ffffff" fontSize="2.4" fontFamily="monospace">PRICE</text>
            <text x="80" y="26" fill="#ffffff" fontSize="2.4" fontFamily="monospace">REVIEWS</text>
            
            {/* Table rows */}
            <line x1="12" y1="34" x2="88" y2="34" stroke="#1e293b" strokeWidth="0.5" />
            <text x="18" y="32" fill="#06b6d4" fontSize="2.2" fontFamily="monospace">#01</text>
            <text x="35" y="32" fill="#cbd5e1" fontSize="2.2" fontFamily="monospace">Wireless Headsets</text>
            <text x="68" y="32" fill="#10b981" fontSize="2.2" fontFamily="monospace">$89.99</text>
            <text x="80" y="32" fill="#64748b" fontSize="2.2" fontFamily="monospace">4.8 (120)</text>

            <line x1="12" y1="41" x2="88" y2="41" stroke="#1e293b" strokeWidth="0.5" />
            <text x="18" y="39" fill="#06b6d4" fontSize="2.2" fontFamily="monospace">#02</text>
            <text x="35" y="39" fill="#cbd5e1" fontSize="2.2" fontFamily="monospace">Smart Watch Active</text>
            <text x="68" y="39" fill="#10b981" fontSize="2.2" fontFamily="monospace">$149.50</text>
            <text x="80" y="39" fill="#64748b" fontSize="2.2" fontFamily="monospace">4.6 (85)</text>
          </svg>
        );
      default:
        return (
          <div className="w-full h-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 font-mono text-xs">
            No illustration representation template.
          </div>
        );
    }
  };

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 bg-transparent border-t border-slate-900/10 text-slate-100 relative"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(6,182,212,0.03),transparent_40%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Group */}
        <div className="flex flex-col items-center text-center space-y-3 mb-12">
          <div className="inline-flex items-center space-x-1 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono rounded-full uppercase tracking-wider">
            <FolderGit className="w-3.5 h-3.5" />
            <span>My Works</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Projects</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full" />
        </div>

        {/* Filter sliding pill trigger items */}
        <div className="flex justify-center mb-12">
          <div className="bg-slate-950 p-1 rounded-xl border border-slate-800/80 flex items-center space-x-1">
            {categories.map((filter) => (
              <button
                key={filter}
                id={`project-filter-${filter.toLowerCase()}`}
                onClick={() => setActiveFilter(filter as any)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium tracking-tight rounded-lg transition-all relative focus:outline-none cursor-pointer ${
                  activeFilter === filter
                    ? 'text-white font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {filter}
                {activeFilter === filter && (
                  <motion.div
                    layoutId="projectFilterActive"
                    className="absolute inset-0 bg-slate-800/80 rounded-lg -z-10 border border-slate-700/40"
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Project Grid Layout */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-slate-950/40 border border-slate-800/80 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:border-purple-500/20 hover:-translate-y-1 transition-all group flex flex-col justify-between"
                id={`project-card-${project.id}`}
              >
                
                {/* SVG Mockup Illustration shell */}
                <div className="aspect-[1.6] overflow-hidden border-b border-slate-800 relative bg-slate-950 flex items-center justify-center">
                  {renderProjectGraphic(project.id)}
                  
                  {/* Subtle hovering tech info drawer */}
                  <div className="absolute inset-x-0 bottom-0 py-2.5 px-4 bg-slate-900/90 backdrop-blur-sm border-t border-slate-800/60 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-between items-center">
                    <span className="text-[10px] font-mono text-cyan-400">View detailed overview docs</span>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-[10px] bg-purple-500/10 border border-purple-500/30 font-medium px-2 py-0.5 rounded text-purple-300"
                    >
                      Maximize
                    </button>
                  </div>
                </div>

                {/* Info block */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] px-2.5 py-0.5 rounded-full font-mono bg-slate-900 border border-slate-800 text-slate-400">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="text-[9px] px-2 py-0.5 rounded-full font-mono bg-amber-500/10 border border-amber-500/20 text-amber-400 font-bold flex items-center gap-1">
                          <Sparkles className="w-2.5 h-2.5" />
                          FEATURED
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-lg font-display font-bold text-white group-hover:text-purple-400 transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="text-xs text-slate-400 leading-relaxed font-sans line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Badges & Actions */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span key={tech} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900/80 border border-slate-800/60 text-indigo-300">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center space-x-2 pt-2 border-t border-slate-900/80">
                      
                      <a
                        id={`project-demo-link-${project.id}`}
                        href={project.liveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 py-1.5 rounded-lg bg-slate-900 border border-slate-800 group-hover:bg-purple-600 group-hover:border-purple-500 group-hover:text-white hover:brightness-110 text-slate-300 text-xs font-semibold font-mono tracking-tight text-center flex items-center justify-center gap-1.5 transition-all"
                      >
                        Live Preview
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <a
                        id={`project-github-link-${project.id}`}
                        href={project.githubLink}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-all flex items-center justify-center"
                        title="View GitHub Repository"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Detail Modal Box (Portals/Glassmorphism drawer detail dialog) */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="max-w-xl w-full bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col justify-between"
              >
                {/* Modal Header */}
                <div className="bg-slate-950 px-5 py-4 border-b border-slate-800/85 flex items-center justify-between">
                  <span className="text-xs text-purple-400 font-mono font-bold flex items-center gap-1">
                    <Code className="w-4 h-4" />
                    PROJECT MAXIMIZER / ANALYTICS
                  </span>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-1 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-850"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="p-6 space-y-5 overflow-y-auto max-h-[70vh]">
                  {/* Miniature Graphic */}
                  <div className="aspect-[1.8] bg-slate-950 rounded-xl overflow-hidden border border-slate-850">
                    {renderProjectGraphic(selectedProject.id)}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] px-2.5 py-0.5 rounded font-mono bg-slate-950 border border-slate-850 text-slate-400 uppercase">
                        {selectedProject.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-display font-extrabold text-white">
                      {selectedProject.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                    {selectedProject.longDescription || selectedProject.description}
                  </p>

                  <div className="space-y-2 border-t border-slate-800/60 pt-4">
                    <span className="text-xs font-mono text-slate-500 block uppercase font-bold">Constructed Stack</span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.technologies.map((tech) => (
                        <span key={tech} className="px-2.5 py-1 rounded text-xs font-mono bg-slate-950 text-cyan-400 border border-slate-850">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal Footer Controls */}
                <div className="bg-slate-950 px-6 py-4 border-t border-slate-800/85 flex items-center justify-end space-x-2">
                  <a
                    href={selectedProject.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-lg bg-slate-905 hover:bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-400 hover:text-white transition-all flex items-center gap-1.5"
                  >
                    <Github className="w-4 h-4" />
                    GitHub Repo
                  </a>
                  <a
                    href={selectedProject.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold transition-all flex items-center gap-1.5"
                  >
                    Launch App
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
