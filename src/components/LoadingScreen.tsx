import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Shield, Cpu, RefreshCw } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(0);

  const logsSequence = [
    "Initializing project build node...",
    "Compiling Ridumika's academic credentials...",
    "Nandha College of Technology - B.E. CSE (2024-2028)...",
    "Integrating technical skills catalog...",
    "Frontend assets parsed: React.js, TypeScript, Tailwind...",
    "Backend routes established: Node.js, Express.js...",
    "Query indexes initialized: MongoDB, MySQL...",
    "Synthesizing Prodigy InfoTech internship records...",
    "Injecting interactive portfolio animations via Framer Motion...",
    "Ready. Staging environment live."
  ];

  useEffect(() => {
    // Progress increment loader
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 15);

    // Staggered terminal logs addition
    let list: string[] = [];
    const logInterval = setInterval(() => {
      if (stage < logsSequence.length) {
        list.push(logsSequence[stage]);
        setLogs([...list]);
        setStage(prev => prev + 1);
      } else {
        clearInterval(logInterval);
      }
    }, 150);

    return () => {
      clearInterval(progressInterval);
      clearInterval(logInterval);
    };
  }, [stage]);

  useEffect(() => {
    if (progress === 100) {
      const waitTimer = setTimeout(() => {
        onComplete();
      }, 600);
      return () => clearTimeout(waitTimer);
    }
  }, [progress, onComplete]);

  return (
    <div className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center text-slate-100 z-[9999] overflow-hidden px-4 font-mono select-none">
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="max-w-xl w-full border border-slate-800 bg-slate-900 shadow-2xl rounded-lg overflow-hidden flex flex-col aspect-video md:aspect-[16/10]"
      >
        {/* Terminal Header */}
        <div className="bg-slate-950 px-4 py-3 flex items-center justify-between border-b border-slate-800">
          <div className="flex space-x-2">
            <span className="w-3 w-3 h-3 rounded-full bg-red-500 block"></span>
            <span className="w-3 w-3 h-3 rounded-full bg-yellow-500 block"></span>
            <span className="w-3 w-3 h-3 rounded-full bg-green-500 block"></span>
          </div>
          <span className="text-xs text-slate-400 font-medium flex items-center tracking-tight">
            <Terminal className="w-3.5 h-3.5 text-cyan-400 mr-1.5 animate-pulse" />
            portfolio-deploy-stdout.log
          </span>
          <span className="text-[10px] text-slate-500">2026_x86_64</span>
        </div>

        {/* Terminal Console */}
        <div className="p-4 flex-1 overflow-y-auto text-xs space-y-2 flex flex-col justify-end min-h-[160px]">
          {logs.map((logStr, i) => (
            <div key={i} className="flex items-start text-emerald-400">
              <span className="text-slate-600 mr-2 shrink-0 select-none">&gt;</span>
              <span className="break-all">{logStr}</span>
            </div>
          ))}
          <div className="flex items-center text-cyan-400 pt-1">
            <span className="mr-2 animate-pulse">&gt;</span>
            <span className="animate-pulse">_</span>
          </div>
        </div>

        {/* Loader Progress Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400 flex items-center gap-1.5 font-medium">
              <Cpu className="w-4 h-4 text-purple-400 animate-spin" />
              Compiling main.tsx
            </span>
            <span className="text-right text-emerald-400 font-bold">{progress}%</span>
          </div>
          <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
            <motion.div 
              className="bg-gradient-to-r from-purple-500 via-cyan-400 to-indigo-500 h-full"
              style={{ width: `${progress}%` }}
              layout
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
