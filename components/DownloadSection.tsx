
import React from 'react';
import { Download, Check } from 'lucide-react';

// Update this URL with your S3 bucket link
const DOWNLOAD_URL = 'https://rag-cli.s3.ap-south-1.amazonaws.com/Rag-CLI-Setup.exe';

export const DownloadSection: React.FC = () => {
  return (
    <section id="download" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-64 bg-emerald-600/10 blur-[100px] rounded-full -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
          Ready to start your <br /> Linux journey?
        </h2>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 md:p-12 mb-12 shadow-2xl relative">
          <div className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-semibold mb-8">
            Current Stable: v1.2.0 (Windows x64)
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <a
              href={DOWNLOAD_URL}
              download="RagulCMD.exe"
              className="w-full md:w-auto flex items-center justify-center gap-3 px-10 py-5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-all shadow-xl shadow-emerald-600/20 active:scale-95 group"
            >
              <Download size={24} className="group-hover:translate-y-0.5 transition-transform" />
              Download RagulCMD.exe
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 pt-8 border-t border-zinc-800 text-left">
            <div className="flex items-start gap-2">
              <div className="mt-1 bg-emerald-500/20 p-0.5 rounded-full">
                <Check size={14} className="text-emerald-500" />
              </div>
              <div>
                <span className="text-zinc-100 text-sm font-semibold block">Simple Installation</span>
                <span className="text-zinc-500 text-xs">Standard .exe wizard</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <div className="mt-1 bg-emerald-500/20 p-0.5 rounded-full">
                <Check size={14} className="text-emerald-500" />
              </div>
              <div>
                <span className="text-zinc-100 text-sm font-semibold block">Java Runtime</span>
                <span className="text-zinc-500 text-xs">Bundled JRE included</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <div className="mt-1 bg-emerald-500/20 p-0.5 rounded-full">
                <Check size={14} className="text-emerald-500" />
              </div>
              <div>
                <span className="text-zinc-100 text-sm font-semibold block">Offline Ready</span>
                <span className="text-zinc-500 text-xs">No internet needed</span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-zinc-500 text-sm italic">
          • Compatible with Windows 10 and Windows 11 •
        </p>
      </div>
    </section>
  );
};
