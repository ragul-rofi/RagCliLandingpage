
import React, { useRef, useEffect, useState, TouchEvent, useCallback } from "react";
import { ChevronLeft, ChevronRight, ArrowRight, BookOpen, ShieldCheck, Cpu, Monitor, Keyboard, Zap } from "lucide-react";

// Simple Card components to replace missing imports
// Fixed: children is made optional to satisfy the TypeScript compiler in some environments 
// that don't correctly infer children from JSX nesting.
const Card = ({ children, className }: { children?: React.ReactNode; className?: string }) => (
  <div className={`rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm ${className}`}>
    {children}
  </div>
);

// Fixed: children is made optional to satisfy the TypeScript compiler in some environments 
// that don't correctly infer children from JSX nesting.
const CardContent = ({ children, className }: { children?: React.ReactNode; className?: string }) => (
  <div className={`p-6 ${className}`}>
    {children}
  </div>
);

// Custom hook to detect mobile
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  return isMobile;
};

export interface ThreeDCarouselItem {
  id: number;
  title: string;
  brand: string;
  description: string;
  tags: string[];
  icon: React.ReactNode;
  link: string;
}

const featureItems: ThreeDCarouselItem[] = [
  {
    id: 0,
    title: "Linux Command Learning",
    brand: "Core Module",
    description: "Practice essential commands like ls, cd, pwd, and mkdir safely. Perfect for students starting their DevOps journey.",
    tags: ["Educational", "Bash"],
    icon: <BookOpen />,
    link: "#download"
  },
  {
    id: 1,
    title: "Secure by Design",
    brand: "Safety Layer",
    description: "Unlike standard terminals, we do not execute raw system calls. Only whitelisted commands are accepted, preventing misuse.",
    tags: ["Secure", "Isolated"],
    icon: <ShieldCheck />,
    link: "#download"
  },
  {
    id: 2,
    title: "Windows Internals",
    brand: "Execution Engine",
    description: "Linux commands are intelligently mapped to internal Java functions (e.g., ls → listFiles()), ensuring 100% safety.",
    tags: ["Java", "System"],
    icon: <Cpu />,
    link: "#download"
  },
  {
    id: 3,
    title: "Desktop GUI",
    brand: "User Interface",
    description: "Built with a refined Java Swing interface. It's a lightweight application that doesn't rely on complex dependencies.",
    tags: ["Swing", "Lightweight"],
    icon: <Monitor />,
    link: "#download"
  },
  {
    id: 4,
    title: "Keyboard-Friendly",
    brand: "UX Design",
    description: "Designed for speed. Use standard terminal shortcuts and command history to navigate your file system with ease.",
    tags: ["Efficient", "Fast"],
    icon: <Keyboard />,
    link: "#download"
  },
  {
    id: 5,
    title: "Offline-First",
    brand: "Connectivity",
    description: "No cloud dependencies. Learn and work entirely offline, making it ideal for restricted school environments.",
    tags: ["Private", "Offline"],
    icon: <Zap />,
    link: "#download"
  }
];

export const Features: React.FC = () => {
  const [active, setActive] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const isMobile = useIsMobile();
  const minSwipeDistance = 50;
  const rotateInterval = 4000;

  const nextSlide = useCallback(() => {
    setActive((prev) => (prev + 1) % featureItems.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActive((prev) => (prev - 1 + featureItems.length) % featureItems.length);
  }, []);

  useEffect(() => {
    if (!isHovering) {
      const interval = setInterval(nextSlide, rotateInterval);
      return () => clearInterval(interval);
    }
  }, [isHovering, nextSlide]);

  const onTouchStart = (e: TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
    setTouchEnd(null);
  };

  const onTouchMove = (e: TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > minSwipeDistance) {
      nextSlide();
    } else if (distance < -minSwipeDistance) {
      prevSlide();
    }
  };

  const getCardAnimationClass = (index: number) => {
    if (index === active) return "scale-100 opacity-100 z-20 pointer-events-auto translate-x-0";
    if (index === (active + 1) % featureItems.length)
      return "translate-x-[40%] scale-90 opacity-40 z-10 pointer-events-none";
    if (index === (active - 1 + featureItems.length) % featureItems.length)
      return "translate-x-[-40%] scale-90 opacity-40 z-10 pointer-events-none";
    return "scale-75 opacity-0 z-0 pointer-events-none";
  };

  return (
    <section id="features" className="pt-0 py-24 bg-zinc-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <h2 className="text-zinc-500 font-semibold uppercase tracking-wider text-sm mb-4">Core Capabilities</h2>
        <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">Engineered for Education</h3>
      </div>

      <div
        className="relative h-[600px] flex items-center justify-center max-w-7xl mx-auto"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
          {featureItems.map((item, index) => (
            <div
              key={item.id}
              className={`absolute w-full max-w-md transform transition-all duration-700 ease-out ${getCardAnimationClass(
                index
              )}`}
            >
              <Card className="h-[480px] w-[400px] shadow-2xl flex flex-col group/card hover:border-emerald-500/30 transition-colors">
                <div className="relative bg-zinc-950/50 p-12 flex items-center justify-center h-56 overflow-hidden border-b border-zinc-800">
                  <div className="absolute inset-0 bg-emerald-500/5 group-hover/card:bg-emerald-500/10 transition-colors" />
                  <div className="relative z-10 flex flex-col items-center gap-4">
                    <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/20 rounded-3xl flex items-center justify-center text-emerald-500 group-hover/card:scale-110 transition-transform duration-500">
                      {React.cloneElement(item.icon as React.ReactElement, { size: 40 })}
                    </div>
                    <div className="text-center">
                       <h3 className="text-xs font-bold text-emerald-500/80 tracking-widest uppercase mb-1">
                        {item.brand}
                      </h3>
                      <div className="w-8 h-0.5 bg-emerald-500/30 mx-auto" />
                    </div>
                  </div>
                </div>

                <CardContent className="p-8 flex flex-col flex-grow bg-zinc-900/40">
                  <h3 className="text-2xl font-bold mb-2 text-white group-hover/card:text-emerald-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-zinc-500 text-sm font-medium mb-4">
                    Rag CLI Platform
                  </p>
                  <p className="text-zinc-300 text-base leading-relaxed flex-grow">
                    {item.description}
                  </p>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {item.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-emerald-500/10 text-emerald-500/70 border border-emerald-500/20 rounded-full text-xs font-semibold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={item.link}
                      className="text-zinc-400 flex items-center hover:text-emerald-400 relative group/link w-fit"
                    >
                      <span className="relative z-10 text-sm font-bold uppercase tracking-widest">Learn more</span>
                      <ArrowRight className="ml-2 w-4 h-4 relative z-10 transition-transform group-hover/link:translate-x-1" />
                      <span className="absolute left-0 -bottom-1 w-0 h-px bg-emerald-500 transition-all duration-300 group-hover/link:w-full" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {!isMobile && (
          <>
            <button
              className="absolute left-10 top-1/2 -translate-y-1/2 w-14 h-14 bg-zinc-900/80 border border-zinc-800 rounded-full flex items-center justify-center text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/50 z-30 shadow-2xl transition-all hover:scale-110 active:scale-95"
              onClick={prevSlide}
              aria-label="Previous"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              className="absolute right-10 top-1/2 -translate-y-1/2 w-14 h-14 bg-zinc-900/80 border border-zinc-800 rounded-full flex items-center justify-center text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/50 z-30 shadow-2xl transition-all hover:scale-110 active:scale-95"
              onClick={nextSlide}
              aria-label="Next"
            >
              <ChevronRight size={28} />
            </button>
          </>
        )}

        <div className="absolute bottom-4 left-0 right-0 flex justify-center items-center space-x-3 z-30">
          {featureItems.map((_, idx) => (
            <button
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                active === idx
                  ? "bg-emerald-500 w-6"
                  : "bg-zinc-800 hover:bg-zinc-700 w-2"
              }`}
              onClick={() => setActive(idx)}
              aria-label={`Go to item ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
