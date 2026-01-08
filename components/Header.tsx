
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6 px-8 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">MemberForge</h1>
            <p className="text-xs text-slate-400 font-medium">Professional Mock Data Generator</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <span className="text-sm text-slate-400 hover:text-indigo-400 transition-colors cursor-pointer">Documentation</span>
          <span className="text-sm text-slate-400 hover:text-indigo-400 transition-colors cursor-pointer">Examples</span>
          <a 
            href="https://github.com" 
            target="_blank" 
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-full transition-all border border-slate-700"
          >
            Github
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
