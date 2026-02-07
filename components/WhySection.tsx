
import React from 'react';
import { AlertCircle, Terminal, ShieldCheck } from 'lucide-react';

export const WhySection: React.FC = () => {
  return (
    <section id="why" className="pt-0 pb-24 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-zinc-500 font-semibold uppercase tracking-wider text-sm mb-4 text-center">The question</h2>
        <h3 className="text-3xl md:text-5xl font-bold text-white mb-16 text-center">Why <span className="text-[#10b981]">Rag CLI?</span></h3>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-zinc-500 font-semibold uppercase tracking-wider text-sm mb-4">The Challenge</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-6 text-white leading-tight">
              Linux learning shouldn't feel <br className="hidden md:block" />
              like a risk to your Windows OS.
            </h3>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
              Windows cannot natively run Linux commands, and solutions like WSL or dual-booting are often too complex or restrictive for students. Beginners need a safe, sandboxed environment where they can learn by doing—without fear of breaking their system.
            </p>

            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center text-red-500 border border-red-500/20">
                  <AlertCircle size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">WSL Limitations</h4>
                  <p className="text-zinc-500">Complex setup and restricted file access can hinder learning for absolute beginners.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Risk-Free Practice</h4>
                  <p className="text-zinc-500">Practice file manipulation and navigation in a controlled Java-based sandbox.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-emerald-500/10 blur-[60px] rounded-full group-hover:bg-emerald-500/20 transition-all duration-700" />
            <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl overflow-hidden">
              <div className="flex items-center gap-3 mb-8">
                <Terminal className="text-emerald-500" />
                <span className="font-semibold text-zinc-100 uppercase text-sm tracking-widest">Problem → Solution</span>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-zinc-950/50 rounded-lg border border-red-500/20">
                  <div className="text-xs font-mono text-zinc-600 mb-2">WINDOWS CMD:</div>
                  <div className="text-sm font-mono text-red-400">'ls' is not recognized as an internal or external command...</div>
                </div>

                <div className="flex justify-center">
                  <div className="w-px h-8 bg-zinc-800" />
                </div>

                <div className="p-4 bg-emerald-500/5 rounded-lg border border-emerald-500/30">
                  <div className="text-xs font-mono text-emerald-500 mb-2">RAG CLI:</div>
                  <div className="text-sm font-mono text-zinc-100 flex items-center gap-2">
                    <span className="text-emerald-500">$ ls</span>
                    <span>→ Documents Downloads Pictures</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-zinc-800 text-center">
                <p className="text-zinc-500 text-sm">
                  We translate Linux intent into safe Windows execution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
