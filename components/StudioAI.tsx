
import React, { useState } from 'react';
import { getCreativeInsight } from '../services/gemini';

export const StudioAI: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setLoading(true);
    const insight = await getCreativeInsight(input);
    setResponse(insight || "Connection error. The metaverse is busy.");
    setLoading(false);
  };

  return (
    <div className={`fixed bottom-8 right-8 z-[100] transition-all duration-300 ${isOpen ? 'w-80' : 'w-14'}`}>
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-white text-blue-600 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      ) : (
        <div className="bg-white text-blue-600 p-6 rounded-3xl shadow-2xl font-mono text-sm relative border-4 border-blue-400">
          <button 
            onClick={() => { setIsOpen(false); setResponse(null); }}
            className="absolute top-4 right-4 text-blue-400 hover:text-blue-600"
          >
            ✕
          </button>
          
          <h3 className="font-pixel text-lg mb-4 text-blue-600">AI CONSULTANT</h3>
          
          {!response ? (
            <form onSubmit={handleAsk} className="space-y-4">
              <p className="text-xs opacity-80 mb-2">Ask our studio AI for technical recommendations or creative concepts.</p>
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Project idea..."
                className="w-full bg-blue-50 border-2 border-blue-200 rounded-xl px-4 py-2 text-blue-800 focus:outline-none focus:border-blue-400 transition-colors"
              />
              <button 
                disabled={loading}
                className="w-full bg-blue-600 text-white py-2 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                {loading ? 'PROCESSING...' : 'GET INSIGHT'}
              </button>
            </form>
          ) : (
            <div className="space-y-4 animate-in fade-in duration-500">
              <p className="text-xs leading-relaxed italic border-l-2 border-blue-200 pl-3">"{input}"</p>
              <div className="text-blue-900 leading-snug">
                {response}
              </div>
              <button 
                onClick={() => setResponse(null)}
                className="text-xs font-bold underline hover:text-blue-800"
              >
                ASK ANOTHER
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
