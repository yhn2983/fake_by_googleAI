
import React, { useState } from 'react';
import { Member } from '../types';

interface DataPreviewProps {
  data: Member[];
}

const DataPreview: React.FC<DataPreviewProps> = ({ data }) => {
  const [copying, setCopying] = useState(false);
  const [viewMode, setViewMode] = useState<'json' | 'table'>('json');

  const jsonString = JSON.stringify(data, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString);
    setCopying(true);
    setTimeout(() => setCopying(false), 2000);
  };

  const handleDownloadJSON = () => {
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `members_${new Date().getTime()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadCSV = () => {
    if (data.length === 0) return;

    const headers = ['id', 'username', 'email', 'phone', 'join_date', 'bio'];
    const csvContent = [
      headers.join(','),
      ...data.map(member => 
        headers.map(header => {
          const val = (member as any)[header] ?? '';
          // Escape double quotes and wrap in double quotes for CSV safety
          const escaped = String(val).replace(/"/g, '""');
          return `"${escaped}"`;
        }).join(',')
      )
    ].join('\n');

    const blob = new Blob(["\ufeff" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `members_${new Date().getTime()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (data.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-slate-800 rounded-3xl p-12 text-center bg-slate-900/20">
        <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-300 mb-2">No Data Generated Yet</h3>
        <p className="text-slate-500 max-w-sm">Configure your requirements on the left and click "Forge Members" to start generating professional mock data.</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col min-h-[600px]">
      <div className="flex flex-col sm:flex-row items-center justify-between p-4 gap-4 border-b border-slate-800 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex gap-2">
           <button 
            onClick={() => setViewMode('json')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${viewMode === 'json' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}`}
          >
            JSON
          </button>
          <button 
            onClick={() => setViewMode('table')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${viewMode === 'table' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}`}
          >
            TABLE
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button 
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold rounded-lg transition-all border border-slate-700 active:scale-95"
          >
            {copying ? (
              <>
                <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Copied!
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
                Copy JSON
              </>
            )}
          </button>
          <button 
            onClick={handleDownloadJSON}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 hover:text-indigo-300 text-xs font-bold rounded-lg transition-all border border-indigo-500/20 active:scale-95"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            JSON
          </button>
          <button 
            onClick={handleDownloadCSV}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-400 hover:text-emerald-300 text-xs font-bold rounded-lg transition-all border border-emerald-500/20 active:scale-95"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2a4 4 0 014-4h4m-4-4l4 4m0 0l-4 4m4-4H3" /></svg>
            CSV
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-[#0b1120]">
        {viewMode === 'json' ? (
          <pre className="p-6 text-sm mono text-indigo-200 leading-relaxed whitespace-pre-wrap">
            {jsonString.split('\n').map((line, i) => {
              if (line.includes(':')) {
                const [key, value] = line.split(':');
                return (
                  <div key={i}>
                    <span className="text-slate-500 mr-2 select-none inline-block w-6 text-right">{i+1}</span>
                    <span className="text-pink-400">{key}</span>:
                    <span className="text-sky-300">{value}</span>
                  </div>
                );
              }
              return (
                <div key={i}>
                  <span className="text-slate-500 mr-2 select-none inline-block w-6 text-right">{i+1}</span>
                  {line}
                </div>
              );
            })}
          </pre>
        ) : (
          <div className="p-0 overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-400 border-collapse">
              <thead className="bg-slate-800/50 sticky top-0 uppercase tracking-widest text-[10px] font-bold text-slate-500">
                <tr>
                  <th className="p-4 border-b border-slate-700">Username</th>
                  <th className="p-4 border-b border-slate-700">Email</th>
                  <th className="p-4 border-b border-slate-700">Phone</th>
                  <th className="p-4 border-b border-slate-700">Bio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {data.map((member) => (
                  <tr key={member.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="p-4 whitespace-nowrap font-medium text-slate-200">{member.username}</td>
                    <td className="p-4 whitespace-nowrap font-mono text-indigo-400">{member.email}</td>
                    <td className="p-4 whitespace-nowrap text-slate-300 font-mono">{member.phone}</td>
                    <td className="p-4 min-w-[200px] leading-relaxed italic">{member.bio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      
      <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-500 font-medium">
        <span>Records: {data.length}</span>
        <span>Generated by Gemini 3 Flash Preview</span>
      </div>
    </div>
  );
};

export default DataPreview;
