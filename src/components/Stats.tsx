import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Award, Code, Cpu, Clock, Check } from 'lucide-react';
import { statsData } from '../data';

interface CounterProps {
  value: number;
  suffix: string;
}

function Counter({ value, suffix }: CounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (end <= 0) {
      setCount(0);
      return;
    }

    const duration = 1000; // 1 second animation duration
    const stepTime = 40; // 40ms interval for smooth progression
    const steps = duration / stepTime;
    const increment = end / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
      {count}
      <span className="text-purple-400 font-bold ml-0.5">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  
  // Icon mapper helper
  const getIcon = (name: string) => {
    switch (name) {
      case 'Briefcase':
        return <Award className="w-5 h-5 text-purple-400" />;
      case 'Code':
        return <Code className="w-5 h-5 text-cyan-400" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-indigo-400" />;
      case 'Clock':
        return <Clock className="w-5 h-5 text-pink-400" />;
      default:
        return <Check className="w-5 h-5 text-slate-400" />;
    }
  };

  return (
    <section
      id="achievements"
      className="py-16 sm:py-20 bg-transparent border-t border-slate-900/10 text-slate-100 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.015),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full font-sans">
        
        {/* Simple Dashboard Head */}
        <div className="flex flex-col items-center text-center space-y-2 mb-12">
          <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase">Interactive Metrics Dashboard</span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-200">Achievements At A Glance</h3>
          <div className="w-8 h-[2px] bg-purple-500 rounded-full" />
        </div>

        {/* Bento statistical grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-lg relative group overflow-hidden hover:border-slate-700/80 transition-colors"
              id={`stat-card-${idx}`}
            >
              {/* Top Row with icon representation */}
              <div className="flex items-center justify-between pb-4">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-805/80">
                  {getIcon(stat.iconName)}
                </div>
                {/* Visual animated tick indicators */}
                <span className="text-[10px] font-mono text-slate-500 font-semibold uppercase tracking-wider">
                  VERIFIED
                </span>
              </div>

              {/* Counts */}
              <div className="space-y-1.5 pt-2">
                <div className="flex items-baseline">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <h4 className="text-xs sm:text-[13px] font-bold text-slate-205">
                  {stat.label}
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed font-light">
                  {stat.description}
                </p>
              </div>

              {/* Bottom decorative glowing beam overlay */}
              <div className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
