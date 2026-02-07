
import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhySection } from './components/WhySection';
import { Features } from './components/Features';
import { Audience } from './components/Audience';
import { DownloadSection } from './components/DownloadSection';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500/30 selection:text-emerald-400">
      <Header />
      <main>
        <Hero />
        <WhySection />
        <Features />
        <Audience />
        <DownloadSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
