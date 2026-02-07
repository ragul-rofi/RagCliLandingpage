
import React from 'react';
import { Terminal } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-zinc-900 border border-zinc-800 rounded flex items-center justify-center text-zinc-400">
              <Terminal size={16} />
            </div>
            <span className="font-bold text-zinc-100">Rag CLI</span>
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-sm text-zinc-500">
            <span>Project in active development</span>
            <span className="hidden md:inline w-1 h-1 bg-zinc-800 rounded-full" />
            <span>Version 1.2.0</span>
            <span className="hidden md:inline w-1 h-1 bg-zinc-800 rounded-full" />
            <span>MIT License</span>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-zinc-900/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-600 text-xs">
            © {new Date().getFullYear()} Rag CLI Project. All rights reserved. Linux is the registered trademark of Linus Torvalds.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-zinc-600 hover:text-emerald-500 transition-colors text-xs font-medium">Privacy Policy</a>
            <a href="#" className="text-zinc-600 hover:text-emerald-500 transition-colors text-xs font-medium">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
