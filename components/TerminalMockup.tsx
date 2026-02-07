
import React, { useState, useEffect, useRef } from 'react';

const commands = [
  { input: 'whoami', output: 'ragul_user' },
  { input: 'ls', output: 'Documents/  Downloads/  Pictures/  projects/' },
  { input: 'cd projects', output: '' },
  { input: 'pwd', output: 'C:/Users/Student/RagulCMD/projects' },
  { input: 'mkdir my_first_linux_lab', output: '' },
  { input: 'ls -l', output: 'drwxr-xr-x  1 user  staff  0 May 20 10:15 my_first_linux_lab/' }
];

export const TerminalMockup: React.FC = () => {
  const [currentLine, setCurrentLine] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [history, setHistory] = useState<{input: string, output: string}[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, displayText]);

  useEffect(() => {
    if (currentLine >= commands.length) {
      const resetTimeout = setTimeout(() => {
        setHistory([]);
        setCurrentLine(0);
        setDisplayText('');
        setIsTyping(true);
      }, 4000);
      return () => clearTimeout(resetTimeout);
    }

    const command = commands[currentLine];
    if (displayText.length < command.input.length) {
      const charTimeout = setTimeout(() => {
        setDisplayText(command.input.slice(0, displayText.length + 1));
      }, 70 + Math.random() * 50); // Variable typing speed for realism
      return () => clearTimeout(charTimeout);
    } else {
      setIsTyping(false);
      const outputTimeout = setTimeout(() => {
        setHistory(prev => [...prev, command]);
        setCurrentLine(prev => prev + 1);
        setDisplayText('');
        setIsTyping(true);
      }, 1000);
      return () => clearTimeout(outputTimeout);
    }
  }, [displayText, currentLine]);

  return (
    <div className="w-full bg-zinc-950 rounded-xl border border-zinc-800 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden font-mono text-sm text-left ring-1 ring-white/5">
      <div className="bg-zinc-900/50 px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-zinc-800" />
          <div className="w-3 h-3 rounded-full bg-zinc-800" />
          <div className="w-3 h-3 rounded-full bg-zinc-800" />
        </div>
        <div className="text-[10px] text-zinc-500 font-sans tracking-widest uppercase font-bold">
          Rag CLI Terminal
        </div>
        <div className="w-12" /> {/* Spacer */}
      </div>
      <div ref={scrollRef} className="p-6 h-[420px] overflow-y-auto bg-black/40 custom-scrollbar">
        <div className="text-emerald-500/60 mb-6 leading-relaxed border-b border-emerald-500/10 pb-4">
          Ragul CommandPrompt [Version 1.2.0]<br />
          (c) 2024 Ragul Project. All Linux commands are sandboxed.<br />
          Ready for input.
        </div>
        
        {history.map((item, idx) => (
          <div key={idx} className="mb-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center gap-2">
              <span className="text-emerald-500 font-bold">➜</span>
              <span className="text-zinc-500">~</span>
              <span className="text-white">{item.input}</span>
            </div>
            {item.output && (
              <div className="text-zinc-400 mt-1 whitespace-pre-wrap leading-relaxed opacity-90">
                {item.output}
              </div>
            )}
          </div>
        ))}
        
        <div className="flex items-center gap-2">
          <span className="text-emerald-500 font-bold">➜</span>
          <span className="text-zinc-500">~</span>
          <span className="text-white">{displayText}</span>
          {isTyping && <span className="w-2 h-5 bg-emerald-500 animate-pulse ml-0.5" />}
        </div>
      </div>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #27272a; border-radius: 10px; }
      `}</style>
    </div>
  );
};
