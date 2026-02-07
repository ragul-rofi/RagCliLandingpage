
import React from 'react';
import { Terminal } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-500/10 border border-emerald-500/20 rounded flex items-center justify-center text-emerald-500">
            <Terminal size={18} />
          </div>
          <span className="font-bold text-xl tracking-tight text-zinc-100">Rag CLI</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          <a href="#why" className="hover:text-emerald-400 transition-colors">Why Rag CLI</a>
          <a href="#features" className="hover:text-emerald-400 transition-colors">Features</a>
          <a href="#download" className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-md transition-all">Download</a>
        </nav>
      </div>
    </header>
  );
};
