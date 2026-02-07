
import React from 'react';
import { GraduationCap, School, User, Command } from 'lucide-react';

const targets = [
  {
    icon: <GraduationCap size={24} />,
    title: "Students",
    description: "CS students needing to learn Bash scripting and file systems without dual-booting or VMs."
  },
  {
    icon: <School size={24} />,
    title: "Educational Labs",
    description: "Ideal for schools with Windows-only systems that want to teach Linux fundamentals safely."
  },
  {
    icon: <User size={24} />,
    title: "Nervous Beginners",
    description: "Anyone afraid of 'breaking their computer' while experimenting with command line power."
  },
  {
    icon: <Command size={24} />,
    title: "Linux Enthusiasts",
    description: "Casual Linux users stuck on a Windows environment who miss their familiar command syntax."
  }
];

export const Audience: React.FC = () => {
  return (
    <section className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-zinc-900/40 border border-zinc-800 rounded-3xl p-12 lg:p-16">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Built for Everyone</h2>
            <p className="text-zinc-500">A versatile tool for various educational and professional needs.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {targets.map((item, idx) => (
              <div key={idx} className="space-y-4">
                <div className="text-emerald-500 bg-emerald-500/10 w-10 h-10 rounded-lg flex items-center justify-center">
                  {item.icon}
                </div>
                <h4 className="text-lg font-bold text-white">{item.title}</h4>
                <p className="text-zinc-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
