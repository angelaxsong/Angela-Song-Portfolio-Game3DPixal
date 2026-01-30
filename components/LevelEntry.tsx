
import React, { useEffect, useState } from 'react';

interface LevelEntryProps {
  isVisible: boolean;
}

export const LevelEntry: React.FC<LevelEntryProps> = ({ isVisible }) => {
  const [showLine1, setShowLine1] = useState(false);
  const [showLine2, setShowLine2] = useState(false);
  const [showLine3, setShowLine3] = useState(false);

  useEffect(() => {
    if (isVisible) {
      const timer1 = setTimeout(() => setShowLine1(true), 200);
      const timer2 = setTimeout(() => setShowLine2(true), 600);
      const timer3 = setTimeout(() => setShowLine3(true), 1000);
      
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    }
  }, [isVisible]);

  return (
    <div className="mb-16 md:mb-24 space-y-4">
      <div 
        className={`font-pixel text-2xl md:text-4xl font-bold uppercase tracking-widest transition-opacity duration-500 ${
          showLine1 ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ color: '#ff3333' }}
      >
        LEVEL 05 — AI BUILDER MODE
      </div>
      
      <div 
        className={`font-mono text-sm md:text-base uppercase tracking-widest transition-opacity duration-500 ${
          showLine2 ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transitionDelay: '200ms' }}
      >
        SYSTEM STATUS: <span style={{ color: '#00ff00' }}>ONLINE</span>
      </div>
      
      <div 
        className={`font-mono text-sm md:text-base uppercase tracking-widest transition-opacity duration-500 ${
          showLine3 ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transitionDelay: '400ms' }}
      >
        PLAYER: ANGELA SONG
      </div>
    </div>
  );
};
