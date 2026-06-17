import { motion } from 'motion/react';
import { personalData, generateResumeText } from '../data';
import { User, GraduationCap, Compass, Download, Sparkles, BookOpen } from 'lucide-react';

export default function About() {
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
      console.error(e);
    }
  };

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-transparent border-t border-slate-900/10 text-slate-100 relative"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.03),transparent_40%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center space-x-1 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono rounded-full uppercase tracking-wider">
            <User className="w-3.5 h-3.5" />
            <span>My story</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Me</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full" />
        </div>

        {/* Bento grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main biographical panel (Col span 7) */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-slate-950/40 border border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-xl backdrop-blur-sm space-y-5"
            >
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white flex items-center gap-2 font-display uppercase">
                <Sparkles className="w-5 h-5 text-purple-400" />
                Who is RIDUMIKA S?
              </h3>
              
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {personalData.aboutMe}
              </p>

              <div className="border-t border-slate-800 pt-5 flex flex-wrap gap-4 items-center justify-between">
                <div className="space-y-1">
                  <span className="text-xs text-slate-500 font-mono block uppercase">Principal Location</span>
                  <span className="text-sm font-semibold text-slate-200">{personalData.location}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-slate-500 font-mono block uppercase">Institutional Focus</span>
                  <span className="text-sm font-semibold text-slate-200">Web Architectures</span>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-slate-500 font-mono block uppercase">Direct Correspondence</span>
                  <span className="text-sm font-semibold text-cyan-400">{personalData.email}</span>
                </div>
              </div>
            </motion.div>

            {/* Interests panel */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-slate-950/40 border border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-xl backdrop-blur-sm space-y-4"
            >
              <h3 className="text-lg font-display font-semibold text-white flex items-center gap-2">
                <Compass className="w-5 h-5 text-cyan-400" />
                Technical Interests & Pillars
              </h3>
              <p className="text-slate-400 text-xs">Some of the areas in Computer Science that I focus on and explore daily:</p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2">
                {personalData.interests.map((interest, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-purple-500/20 hover:bg-slate-900/80 transition-all text-center flex items-center justify-center"
                  >
                    <span className="text-xs font-mono font-medium text-purple-300 sm:text-[13px]">{interest}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Education card right panel (Col span 5) */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-tr from-purple-900/20 via-slate-900/90 to-cyan-900/10 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden group/box"
            >
              {/* Abstract decorative accent overlays */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl transform translate-x-12 -translate-y-12" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl transform -translate-x-8 translate-y-8" />

              <div className="flex items-start justify-between">
                <div className="p-3 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white shadow-lg">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-400">
                  ESTD. GRAD: {personalData.graduationYear}
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <span className="text-[10px] text-purple-400 font-mono tracking-wider block uppercase font-bold">Current Academic Degree</span>
                <h4 className="text-xl sm:text-2xl font-display font-extrabold text-white leading-tight group-hover/box:text-cyan-400 transition-colors">
                  {personalData.degree}
                </h4>
                <p className="text-sm text-slate-300 font-medium">{personalData.college}</p>
                
                <div className="border-t border-slate-800/80 pt-4 space-y-2.5">
                  <span className="text-xs text-slate-500 font-mono block uppercase">Notable Curriculum Pillars</span>
                  <div className="flex flex-wrap gap-1.5">
                    {["Data Structures", "Algorithms", "Web Systems", "DB Management"].map((item, idx) => (
                      <span key={idx} className="bg-slate-950 px-2.5 py-1 rounded-md text-[10.5px] font-mono text-slate-400 border border-slate-800/60">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
