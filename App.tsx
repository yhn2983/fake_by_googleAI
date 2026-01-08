
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import DataPreview from './components/DataPreview';
import { Member, GenerationParams, GenerationStatus } from './types';
import { generateMemberData } from './services/geminiService';

const App: React.FC = () => {
  const [data, setData] = useState<Member[]>([]);
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async (params: GenerationParams) => {
    setStatus(GenerationStatus.LOADING);
    setError(null);
    try {
      const generatedData = await generateMemberData(params);
      setData(generatedData);
      setStatus(GenerationStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred during data generation.");
      setStatus(GenerationStatus.ERROR);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col selection:bg-indigo-500/30">
      <Header />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-12 md:px-8">
        <div className="flex flex-col gap-12">
          
          {/* Top Section - Form & Intro */}
          <section className="max-w-4xl mx-auto w-full space-y-8">
            <div className="text-center">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
                Generate Instant <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">Context</span>.
              </h2>
              <p className="text-slate-400 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
                Craft high-fidelity test data with authentic Traditional Chinese content and localized formats. Perfect for UI testing, prototyping, and database seeding.
              </p>
            </div>

            <ControlPanel 
              onGenerate={handleGenerate} 
              isLoading={status === GenerationStatus.LOADING} 
            />
            
            {status === GenerationStatus.ERROR && (
              <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-4 text-red-400 text-sm flex items-start gap-3 animate-pulse">
                <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p>{error}</p>
              </div>
            )}
          </section>

          {/* Bottom Section - Preview Area */}
          <section className="w-full">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2a4 4 0 014-4h4m-4-4l4 4m0 0l-4 4m4-4H3" />
                </svg>
                Output Preview
              </h3>
              {data.length > 0 && (
                 <span className="text-xs font-mono text-slate-500 bg-slate-800/50 px-2 py-1 rounded">
                   {data.length} records generated
                 </span>
              )}
            </div>
            <DataPreview data={data} />
          </section>

        </div>
      </main>

      <footer className="mt-auto py-12 px-8 border-t border-slate-800 bg-slate-900/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-slate-500 text-sm">© 2024 MemberForge AI. All rights reserved.</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-xs font-bold text-slate-500 hover:text-white uppercase tracking-widest transition-colors">Privacy</a>
            <a href="#" className="text-xs font-bold text-slate-500 hover:text-white uppercase tracking-widest transition-colors">Terms</a>
            <a href="#" className="text-xs font-bold text-slate-500 hover:text-white uppercase tracking-widest transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
