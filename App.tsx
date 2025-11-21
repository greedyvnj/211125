import React, { useState } from 'react';
import { Tab } from './types';
import { Calculator } from './components/Calculator';
import { Checklist } from './components/Checklist';
import { Countdown } from './components/Countdown';
import { Snowfall } from './components/ui/Snowfall';
import { MusicPlayer } from './components/ui/MusicPlayer';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('calculator');

  return (
    <div className="min-h-screen relative overflow-x-hidden flex flex-col font-sans">
      
      {/* BACKGROUND EFFECTS (Data Smoke & Snow) - Hidden on Print */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden no-print bg-voneus-dark">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-voneus-teal/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob opacity-60"></div>
        <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-voneus-pink/20 rounded-full mix-blend-screen filter blur-[80px] animate-blob animation-delay-2000 opacity-50"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-voneus-yellow/10 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-4000 opacity-40"></div>
        <Snowfall />
      </div>

      {/* Music Player Control */}
      <div className="no-print">
        <MusicPlayer />
      </div>

      {/* MAIN CONTENT */}
      <main className="relative z-10 flex-grow flex flex-col w-full max-w-5xl mx-auto px-4 md:px-6">
        
        {/* HEADER (Countdown) */}
        <Countdown />

        {/* NAVIGATION TABS */}
        <div className="flex justify-center space-x-2 md:space-x-4 mb-8 no-print sticky top-0 z-50 pt-4 pb-2 bg-voneus-dark/80 backdrop-blur-sm">
          <button
            onClick={() => setActiveTab('calculator')}
            className={`px-5 py-2.5 rounded-full text-sm md:text-base font-medium transition-all duration-300 border ${
              activeTab === 'calculator' 
                ? 'bg-voneus-teal text-black border-voneus-teal shadow-[0_0_15px_rgba(0,214,182,0.4)]' 
                : 'bg-white/5 text-gray-400 border-white/10 hover:bg-white/10 hover:text-white'
            }`}
          >
            Bandwidth Calculator
          </button>
          <button
            onClick={() => setActiveTab('checklist')}
            className={`px-5 py-2.5 rounded-full text-sm md:text-base font-medium transition-all duration-300 border ${
              activeTab === 'checklist' 
                ? 'bg-voneus-yellow text-black border-voneus-yellow shadow-[0_0_15px_rgba(255,255,0,0.4)]' 
                : 'bg-white/5 text-gray-400 border-white/10 hover:bg-white/10 hover:text-white'
            }`}
          >
            Prep Checklist
          </button>
        </div>

        {/* TAB CONTENT */}
        <div className="flex-grow relative">
          {activeTab === 'calculator' && (
            <div className="animate-fade-in h-full">
              <Calculator />
            </div>
          )}
          {activeTab === 'checklist' && (
            <div className="animate-fade-in h-full">
              <Checklist />
            </div>
          )}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 py-8 text-center text-gray-600 text-xs mt-auto border-t border-white/5 no-print">
        <p>© {new Date().getFullYear()} Voneus. All rights reserved. Voneus is not responsible for the quality of your turkey.</p>
      </footer>

    </div>
  );
};

export default App;