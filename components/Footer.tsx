
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="px-6 md:px-12 py-12 flex justify-between items-end text-[10px] md:text-xs uppercase tracking-[0.2em] opacity-70">
      <div>
        DESIGNING AI PRODUCTS AS PLAYABLE SYSTEMS · © ANGELA SONG
      </div>
      
      <div className="text-right">
        SCROLL DOWN<br />
        TO DISCOVER
        <div className="mt-2 inline-block border border-white p-1">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </footer>
  );
};
