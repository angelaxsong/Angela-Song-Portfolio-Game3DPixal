
import React from 'react';

interface SystemMarkingsProps {
  variant?: 'above' | 'below';
}

export const SystemMarkings: React.FC<SystemMarkingsProps> = ({ variant = 'above' }) => {
  // Generate repeating patterns for system markings
  const generatePattern = () => {
    const patterns = [
      '► 01010101 ////////// 01010101',
      '////////// ► 01010101 //////////',
      '01010101 ////////// ► 01010101',
    ];
    return patterns.join(' ').repeat(10); // Repeat to fill width
  };

  return (
    <div className={`font-mono text-xs md:text-sm text-black/40 tracking-wider overflow-hidden ${variant === 'above' ? 'mb-4 md:mb-6' : 'mt-4 md:mt-6'}`}>
      <div className="whitespace-nowrap select-none">
        {generatePattern()}
      </div>
    </div>
  );
};
