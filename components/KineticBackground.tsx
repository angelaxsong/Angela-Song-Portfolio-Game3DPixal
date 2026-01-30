
import React, { useEffect, useState, useRef } from 'react';

interface KineticBackgroundProps {
  disabled?: boolean;
}

export const KineticBackground: React.FC<KineticBackgroundProps> = ({ disabled = false }) => {
  const [translateX, setTranslateX] = useState(0);
  const rafRef = useRef<number>();

  useEffect(() => {
    if (disabled) {
      setTranslateX(0);
      return;
    }

    const handleScroll = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      
      rafRef.current = requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        setTranslateX(scrollY * 0.3);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [disabled]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div 
        className="absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap"
        style={{
          transform: `translateX(${translateX}px)`,
          willChange: 'transform'
        }}
      >
        <span className="font-pixel text-[200px] md:text-[400px] text-red-500 opacity-10 font-bold uppercase tracking-tighter select-none">
          {'EXPERIENCE '.repeat(20)}
        </span>
      </div>
    </div>
  );
};
