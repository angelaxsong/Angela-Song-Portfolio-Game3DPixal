
import React from 'react';

interface SystemGridProps {
  visible?: boolean;
}

export const SystemGrid: React.FC<SystemGridProps> = ({ visible = true }) => {
  if (!visible) return null;

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-0 opacity-20"
      style={{
        backgroundImage: `
          linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        backgroundPosition: '0 0'
      }}
    />
  );
};
