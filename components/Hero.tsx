
import React from 'react';
import { TerminalMockup } from './TerminalMockup';
import { Download, LayoutList } from 'lucide-react';

// Update this URL with your S3 bucket link
const DOWNLOAD_URL = 'https://rag-cli.s3.ap-south-1.amazonaws.com/Rag-CLI-Setup.exe';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-24 pt-24 lg:pb-40 overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-emerald-600/10 blur-[150px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-widest mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Internal Java Execution Engine
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-8">
          The Best <br className="hidden md:block" />
          <span className="text-emerald-500">Linux Terminal</span> <br className="hidden md:block" />
          for Windows.
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-zinc-400 mb-12 font-medium leading-relaxed">
          Master the command line in a safe, controlled environment. No WSL setup, no system risks, and 100% Windows compatible.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-24">
          <a
            href={DOWNLOAD_URL}
            download="RagulCMD.exe"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-all shadow-[0_20px_40px_-15px_rgba(16,185,129,0.3)] active:scale-95"
          >
            <Download size={22} />
            Download for Windows
          </a>
          <a
            href="#features"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 bg-zinc-900 hover:bg-zinc-800 text-zinc-100 font-bold rounded-xl border border-zinc-800 transition-all hover:border-zinc-700"
          >
            <LayoutList size={22} className="text-zinc-500" />
            Supported Commands
          </a>
        </div>

        <div className="max-w-5xl mx-auto px-2 relative">
          <div className="absolute -inset-4 bg-emerald-500/5 blur-3xl -z-10 rounded-full" />
          <TerminalMockup />
        </div>
      </div>
    </section>
  );
};
