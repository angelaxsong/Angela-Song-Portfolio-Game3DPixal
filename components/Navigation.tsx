
import React from 'react';

interface NavigationProps {
  time: string;
  onMenuClick: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ time, onMenuClick }) => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 flex justify-between items-start text-xs uppercase tracking-widest pointer-events-none">
      <div className="pointer-events-auto">
        <div className="font-bold">AI Product Designer</div>
        <div className="opacity-70">{time}</div>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 top-4 pointer-events-auto">
        <h1 className="font-pixel text-4xl md:text-5xl font-bold tracking-tighter cursor-crosshair">
          ANGELA SONG
        </h1>
        <div className="text-[8px] text-center mt-[-4px] tracking-[0.4em] opacity-80">PORTFOLIO</div>
      </div>

      <div className="flex gap-8 items-center pointer-events-auto">
        <div className="hidden md:flex items-center">
          <div className="w-10 h-10 border border-white rounded-full flex items-center justify-center cursor-pointer hover:bg-white hover:text-blue-600 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 12c0-4.418 3.582-8 8-8s8 3.582 8 8-3.582 8-8 8-8-3.582-8-8z" />
              <path d="M8 12h8" />
              <path d="M12 8v8" />
            </svg>
          </div>
        </div>
        <button className="bg-black text-white px-6 py-3 rounded-full hover:bg-gray-900 transition-colors hidden sm:block">
          GET IN TOUCH
        </button>
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onMenuClick();
          }}
          className="font-bold hover:underline cursor-pointer pointer-events-auto relative z-50"
          aria-label="Open System Console"
          type="button"
          style={{ pointerEvents: 'auto' }}
        >
          MENU
        </button>
      </div>
    </nav>
  );
};
