
import React, { useState } from 'react';
import { GenerationParams } from '../types';

interface ControlPanelProps {
  onGenerate: (params: GenerationParams) => void;
  isLoading: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ onGenerate, isLoading }) => {
  const [count, setCount] = useState(5);
  const [theme, setTheme] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate({ count, theme });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
      <h2 className="text-lg font-semibold text-white mb-8 flex items-center gap-2">
        <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
        Configuration
      </h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-300">
            Record Count: <span className="text-indigo-400 font-bold ml-1">{count}</span>
          </label>
          <input
            type="range"
            min="1"
            max="20"
            value={count}
            onChange={(e) => setCount(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
          <div className="flex justify-between text-[10px] text-slate-500 uppercase font-bold tracking-wider">
            <span>1 unit</span>
            <span>20 units</span>
          </div>
        </div>

        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-300">
            Persona Theme (Optional)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. Software Engineers, Gamers..."
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="flex-1 bg-slate-800 border border-slate-700 rounded-lg py-2.5 px-4 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-sm"
            />
            <button
              type="submit"
              disabled={isLoading}
              className={`whitespace-nowrap py-2.5 px-6 rounded-lg font-bold text-white transition-all flex items-center justify-center gap-2 shadow-lg ${
                isLoading 
                  ? 'bg-slate-700 cursor-not-allowed opacity-70' 
                  : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 active:scale-[0.98] shadow-indigo-500/10'
              }`}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Forging...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Forge Data
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      <div className="mt-10 pt-6 border-t border-slate-800">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mr-2">Supported Formats:</span>
          {['UUID', 'Email', 'Username', 'Taiwan Mobile', 'ISO Date', '繁體中文 Bio'].map((field) => (
            <div key={field} className="flex items-center gap-1.5 px-2 py-1 bg-slate-800/50 border border-slate-700 rounded-md text-[10px] text-slate-400 font-medium">
              <svg className="w-2.5 h-2.5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              {field}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;
