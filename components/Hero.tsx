
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="mt-20 mb-24 md:mb-40">
      <div className="flex items-end gap-4 mb-4">
        <h2 className="font-pixel text-6xl md:text-9xl uppercase leading-none select-none">
          Work
        </h2>
        <div className="mb-4">
          <svg className="w-8 h-8 md:w-16 md:h-16 rotate-45" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-label="NEXT QUEST">
            <path d="M7 7h10v10M7 17L17 7" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
      
      <div className="max-w-xl text-sm md:text-base opacity-90 leading-relaxed font-mono">
        I design AI-powered products as interactive systems. From agentic workflows to multimodal UX, every decision is a mechanic, every flow is gameplay.
      </div>
    </section>
  );
};
