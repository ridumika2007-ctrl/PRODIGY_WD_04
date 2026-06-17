import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Terminal, Sparkles, ExternalLink, GitBranch, Code, ShieldCheck, Award } from 'lucide-react';

interface SkillItem {
  name: string;
  logoUrl: string;
}

interface ToolItem {
  name: string;
  logoUrl: string;
  description: string;
  popupTitle: string;
  popupType: 'github' | 'vscode' | 'linkedin';
}

export default function Skills() {
  const [activeTool, setActiveTool] = useState<string | null>(null);

  // Core Tech Skills
  const coreSkills: SkillItem[] = [
    { name: "Python", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "Java", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
    { name: "C Language", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
    { name: "MySQL", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    { name: "HTML5", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS3", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { name: "JavaScript", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "React", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  ];

  // Developer Tools with Popup Content
  const tools: ToolItem[] = [
    {
      name: "GitHub",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      description: "Hosting code, contribution pipelines, and open source collaboration records.",
      popupTitle: "@ridumika-s on GitHub",
      popupType: 'github'
    },
    {
      name: "VS Code",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
      description: "Primary script editing ecosystem with comprehensive TypeScript and React plugins.",
      popupTitle: "Development Environment",
      popupType: 'vscode'
    },
    {
      name: "LinkedIn",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg",
      description: "Professional networking and sharing verified engineering project details.",
      popupTitle: "LinkedIn Network Profile",
      popupType: 'linkedin'
    }
  ];

  // Simulated heatmap cells for GitHub Popup
  const generateHeatmap = () => {
    const cells = [];
    for (let i = 0; i < 48; i++) {
      const level = Math.floor(Math.random() * 4); // 0 to 3
      cells.push(level);
    }
    return cells;
  };

  const heatmapCells = generateHeatmap();

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 bg-transparent border-t border-slate-950/10 text-slate-100 relative overflow-hidden"
    >
      {/* Visual background glows */}
      <div className="absolute top-1/4 left-1/12 w-80 h-80 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/12 w-80 h-80 bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full font-sans">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono rounded-full uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            <span>Core Competencies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white uppercase">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Tech Stack</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md leading-relaxed">
            A verified visual directory of technical systems and development environments.
          </p>
          <div className="w-12 h-[2px] bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full mt-1" />
        </div>

        {/* 2-Column Responsive Layout: Core Languages vs Developer Tools */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Column A (7 cols): Core Languages Grid (No scores - just clean high-tech logos) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center space-x-2.5 mb-2">
              <Code className="w-4 h-4 text-purple-400" />
              <h3 className="font-display font-bold text-lg text-slate-200">Programming Languages & Databases</h3>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {coreSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ scale: 1.05, translateY: -4 }}
                  className="bg-slate-900/50 border border-slate-800/80 hover:border-purple-500/30 hover:bg-slate-900 rounded-2xl p-5 flex flex-col items-center justify-center text-center transition-all shadow-md group relative overflow-hidden"
                  id={`skill-card-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {/* Glowing background patch on hover */}
                  <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  
                  {/* Logo Image */}
                  <div className="w-16 h-16 mb-4 flex items-center justify-center p-2 rounded-xl bg-slate-950 border border-slate-800/60 relative z-10">
                    <img 
                      src={skill.logoUrl} 
                      alt={`${skill.name} icon`} 
                      className="w-11 h-11 object-contain filter group-hover:brightness-110 transition-all"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        // Fallback simple indicator if CDN has issues
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>

                  {/* Name (Full capitalized when applicable/clean layout) */}
                  <span className="font-mono font-medium text-xs text-slate-300 tracking-wide block relative z-10 group-hover:text-white">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Column B (5 cols): Dev Ecosystem & Interactive Tooltips/Popups */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center space-x-2.5 mb-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <h3 className="font-display font-bold text-lg text-slate-200">Developer Tools</h3>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm mb-4">
              Hover or tap on any developer platform card below to launch its interactive live dashboard popup frame.
            </p>

            <div className="space-y-4 relative">
              {tools.map((tool) => (
                <div
                  key={tool.name}
                  className="relative"
                  onMouseEnter={() => setActiveTool(tool.popupType)}
                  onMouseLeave={() => setActiveTool(null)}
                  onClick={() => setActiveTool(activeTool === tool.popupType ? null : tool.popupType)}
                  id={`tool-wrapper-${tool.popupType}`}
                >
                  {/* Main Tool Card */}
                  <div className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    activeTool === tool.popupType 
                      ? 'bg-slate-900 border-cyan-500/50 shadow-cyan-950/40 shadow-lg' 
                      : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/60'
                  }`}>
                    <div className="flex items-center space-x-4">
                      {/* Logo Frame */}
                      <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-lg">
                        <img 
                          src={tool.logoUrl} 
                          alt={`${tool.name} logo`} 
                          className="w-7 h-7 object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="text-left">
                        <h4 className="text-sm font-bold text-slate-100 font-mono tracking-wide">{tool.name}</h4>
                        <p className="text-[11px] text-slate-400 max-w-[260px] line-clamp-1">{tool.description}</p>
                      </div>
                    </div>
                    
                    <span className="text-[10px] bg-slate-950 border border-slate-800 px-2 py-1 rounded text-cyan-400 font-mono hidden sm:inline-block">
                      LIVE POPUP
                    </span>
                  </div>

                  {/* Absolute Popup Frame (Renders the mockup screens beautifully) */}
                  <AnimatePresence>
                    {activeTool === tool.popupType && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute z-30 left-0 right-0 top-full mt-2 bg-slate-900 border border-cyan-500/40 rounded-2xl p-5 shadow-2xl backdrop-blur-md pointer-events-auto"
                        id={`tool-popup-${tool.popupType}`}
                      >
                        {/* Terminal Header Bar */}
                        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3.5">
                          <div className="flex items-center space-x-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                            <span className="text-[11px] text-slate-400 font-mono ml-2">{tool.popupTitle}</span>
                          </div>
                          <span className="text-[10px] text-cyan-400 bg-cyan-950/50 border border-cyan-900 px-2 py-0.5 rounded font-mono">
                            active_instance.xml
                          </span>
                        </div>

                        {/* Interactive Dynamic Custom Visual Content based on Tool Type */}
                        {tool.popupType === 'github' && (
                          <div className="space-y-3 font-mono text-[11px]">
                            {/* Github header specs */}
                            <div className="flex justify-between text-slate-400">
                              <span>repository: ridumika-s/personal-portfolio</span>
                              <span className="text-green-400 flex items-center"><GitBranch className="w-3 h-3 mr-1" /> Main</span>
                            </div>
                            
                            {/* Contribution Map Grid Layout */}
                            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                              <p className="text-[10px] text-slate-500 mb-2 font-semibold">COMMIT PIPELINE SYSTEM CONTROLLER</p>
                              <div className="grid grid-cols-12 gap-1.5">
                                {heatmapCells.map((val, cellIdx) => (
                                  <div
                                    key={cellIdx}
                                    className={`aspect-square rounded-[2px] transition-colors ${
                                      val === 0 ? 'bg-slate-900' :
                                      val === 1 ? 'bg-emerald-950 border border-emerald-900/30' :
                                      val === 2 ? 'bg-emerald-800' : 'bg-emerald-400'
                                    }`}
                                  />
                                ))}
                              </div>
                              <div className="flex items-center justify-between mt-2.5 text-[9px] text-slate-500">
                                <span>Total Commits: 285+ Saved</span>
                                <span>Recent: Just Now</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {tool.popupType === 'vscode' && (
                          <div className="space-y-2 text-[10.5px] font-mono text-left bg-slate-950 p-4 rounded-lg border border-slate-800 overflow-x-auto select-none">
                            <p className="text-slate-500">// Simulating active development workspace</p>
                            <p className="text-purple-400">import <span className="text-white">React</span> from <span className="text-cyan-400">'react'</span>;</p>
                            <p className="text-purple-400">import <span className="text-white">{"{ motion }"}</span> from <span className="text-cyan-400">'motion/react'</span>;</p>
                            <p className="text-slate-400"><span className="text-emerald-400">function</span> <span className="text-yellow-400">Portfolio()</span> {"{"}</p>
                            <p className="text-slate-100">&nbsp;&nbsp;return (</p>
                            <p className="text-purple-400">&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-blue-400">div</span> <span className="text-yellow-400">className</span>=<span className="text-cyan-400">"text-bold"</span>&gt;</p>
                            <p className="text-white">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;RIDUMIKA_S_PORTFOLIO_ACTIVE</p>
                            <p className="text-purple-400">&nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span className="text-blue-400">div</span>&gt;</p>
                            <p className="text-slate-100">&nbsp;&nbsp;&nbsp;&nbsp;);</p>
                            <p className="text-slate-400">{"}"}</p>
                            <p className="text-emerald-400 mt-2 text-center text-[10px]">// Environment: Live Ready • npm run build succeeded</p>
                          </div>
                        )}

                        {tool.popupType === 'linkedin' && (
                          <div className="space-y-3">
                            {/* Profile Mini Card Visual */}
                            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-start space-x-3 text-left">
                              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-500 to-cyan-400 flex items-center justify-center font-display font-extrabold text-white text-md">
                                RS
                              </div>
                              <div className="flex-1 space-y-1">
                                <div className="flex items-center space-x-1">
                                  <h5 className="text-xs font-bold text-slate-100 font-mono uppercase">RIDUMIKA S</h5>
                                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                                </div>
                                <p className="text-[10px] text-slate-400 leading-tight">Student at Nandha College of Technology • Web Developer</p>
                                <span className="inline-block text-[9px] font-mono tracking-widest text-[#0077b5] bg-[#0077b5]/10 border border-[#0077b5]/20 px-1.5 py-0.2 rounded mt-1 font-semibold uppercase">
                                  Open to Collaborate
                                </span>
                              </div>
                            </div>
                            
                            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1 px-1">
                              <span className="flex items-center"><Award className="w-3.5 h-3.5 mr-1 text-yellow-500" /> 500+ Connections</span>
                              <a 
                                href="https://linkedin.com/in/ridumika-s" 
                                target="_blank" 
                                rel="noreferrer" 
                                className="text-cyan-400 hover:underline flex items-center space-x-0.5"
                              >
                                <span>Go to profile</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        )}
                        
                        <div className="w-full text-center text-[10px] text-slate-500 mt-2 font-mono italic">
                          Click / hover off the card to close
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Dynamic Continuous Learning Footer Statement */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 p-5 border border-slate-900 bg-slate-950 rounded-2xl max-w-2xl mx-auto text-center flex flex-col items-center justify-center space-y-2.5 shadow-xl"
        >
          <div className="flex items-center space-x-1.5 text-xs text-purple-400 font-mono">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span>Continuous Learning Philosophy</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed max-w-lg">
            I actively practice code construction via daily task exercises, study official standards (Vite frameworks, React components, Tailwind styling engines), and save all technical versions on GitHub.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
