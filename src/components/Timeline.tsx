import { motion } from 'motion/react';
import { GraduationCap, Briefcase, Calendar, BookOpen, Clock, Award, ShieldCheck } from 'lucide-react';
import { educationTimelineData, experienceData, accomplishmentsData } from '../data';

export default function Timeline() {
  return (
    <section
      id="education"
      className="py-20 sm:py-28 bg-transparent border-t border-slate-900/10 text-slate-100 relative"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.02),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Title Group */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center space-x-1 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono rounded-full uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Learning Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white">
            Education & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Experience</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full" />
        </div>

        {/* Double Column Bento Layout: Experiences Left / Education Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Work Experiences (Col span 5/6) */}
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center space-x-3 pb-2 border-b border-slate-800">
                <div className="p-2 ml-1 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-display font-bold text-white">Work Experience</h3>
              </div>

              {experienceData.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden group hover:border-cyan-500/20 transition-colors"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/3 rounded-full blur-xl pointer-events-none" />

                  {/* Role Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pb-4 border-b border-slate-800/60">
                    <div>
                      <h4 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                        {exp.role}
                      </h4>
                      <p className="text-sm text-slate-300 font-medium">
                        {exp.organization} — <span className="text-slate-500 text-xs">{exp.location}</span>
                      </p>
                    </div>
                    
                    {/* Duration badge */}
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-cyan-500/10 border border-cyan-500/25 rounded-full text-[11px] font-mono text-cyan-400 w-fit shrink-0">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.duration}
                    </span>
                  </div>

                  {/* Bullet description List */}
                  <ul className="mt-4 space-y-2.5">
                    {exp.description.map((bullet, bulletIdx) => (
                      <li key={bulletIdx} className="flex items-start text-xs sm:text-sm text-slate-400 leading-relaxed">
                        <span className="text-cyan-500 mr-2.5 mt-1.5 shrink-0 select-none">●</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Badges footer */}
                  <div className="mt-5 pt-4 border-t border-slate-805/40 flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-950 text-slate-400">
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Achievements Summary Block (Satisfies section 5 "Achievements & Accomplishments") */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-6 p-6 border border-slate-800 bg-slate-955 rounded-2xl space-y-4"
              id="timeline-achievements-block"
            >
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Award className="w-4.5 h-4.5 text-purple-400" />
                Intership Accomplishments
              </h4>
              <div className="grid grid-cols-1 gap-2.5">
                {accomplishmentsData.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-350">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Education Timeline (Col span 6) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center space-x-3 pb-2 border-b border-slate-800">
              <div className="p-2 ml-1 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-display font-bold text-white">Education History</h3>
            </div>

            {/* Vertical timeline trail */}
            <div className="relative border-l-2 border-slate-800 ml-4 py-2 pl-6 space-y-8">
              {educationTimelineData.map((edu, idx) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative space-y-2.5 group"
                  id={`edu-timeline-node-${edu.id}`}
                >
                  {/* Timeline bullet node */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-purple-500 group-hover:bg-purple-500 group-hover:scale-110 transition-all flex items-center justify-center shadow shadow-purple-500/50">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full group-hover:bg-slate-950" />
                  </div>

                  {/* Header info */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <h4 className="text-base sm:text-lg font-bold text-slate-100 group-hover:text-purple-400 transition-colors">
                      {edu.title}
                    </h4>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-slate-900 border border-slate-800 rounded text-[10.5px] font-mono text-slate-400 w-fit shrink-0">
                      <Clock className="w-3 h-3 text-slate-500" />
                      {edu.duration}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-purple-300 font-medium">{edu.institution}</p>
                  
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans font-light">
                    {edu.description}
                  </p>

                  {/* Extra courses rendering */}
                  {edu.courses && (
                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {edu.courses.map((course) => (
                        <span key={course} className="px-2 py-0.5 rounded text-[10px] bg-slate-900 border border-slate-850 text-slate-500">
                          {course}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
