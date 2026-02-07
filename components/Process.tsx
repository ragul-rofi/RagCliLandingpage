
import React from 'react';
import { MousePointer2, ShieldCheck, Database, Terminal } from 'lucide-react';

export const Process: React.FC = () => {
  const steps = [
    {
      icon: <MousePointer2 size={28} />,
      title: "Input Capture",
      text: "Users type a Linux command into the Swing interface as a standard string."
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Validation",
      text: "The command is instantly verified against our secure whitelist of supported actions."
    },
    {
      icon: <Database size={28} />,
      title: "Logic Mapping",
      text: "The validated command triggers a safe, internal Java function that mimics Linux behavior."
    },
    {
      icon: <Terminal size={28} />,
      title: "Safe Execution",
      text: "Standard Windows-compatible results are returned and rendered in the console."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">How It Works</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            A high-level overview of our secure translation layer.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8 relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-[40px] left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent -z-10" />
          
          {steps.map((step, idx) => (
            <div key={idx} className="relative flex flex-col items-center text-center p-6 bg-zinc-900/20 rounded-2xl border border-zinc-800/50 hover:bg-zinc-900/40 transition-colors">
              <div className="w-16 h-16 bg-zinc-950 border border-zinc-800 rounded-full flex items-center justify-center text-emerald-500 mb-6 shadow-2xl">
                {step.icon}
              </div>
              <h4 className="text-lg font-bold text-white mb-3">{step.title}</h4>
              <p className="text-zinc-500 text-sm leading-relaxed">{step.text}</p>
              
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-[40px] -right-4 translate-x-1/2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500/40" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
