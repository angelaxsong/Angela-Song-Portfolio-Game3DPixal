
import React, { useState } from 'react';

interface Ability {
  id: string;
  name: string;
  type: string;
  status: string;
  function: string;
  capabilities: string[];
}

interface MissionCardProps {
  mission: Ability;
  index: number;
}

export const MissionCard: React.FC<MissionCardProps> = ({ mission, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative flex-shrink-0 w-[350px] md:w-[450px] border border-white/20 bg-black/30 p-6 md:p-8 transition-all duration-300 hover:border-red-500/50 hover:bg-black/50 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: isHovered ? 'translateY(-4px) skewX(-1deg)' : 'translateY(0) skewX(0)',
        filter: isHovered ? 'contrast(1.1)' : 'contrast(1)',
      }}
    >
      <div className="space-y-4 md:space-y-5">
        <div className="font-mono text-xs opacity-60 uppercase tracking-widest">
          {mission.id}
        </div>
        
        <div className="font-pixel text-2xl md:text-3xl font-bold uppercase tracking-tighter text-white">
          {mission.name}
        </div>
        
        <div className="font-mono text-xs uppercase tracking-widest opacity-80">
          TYPE: <span className="text-red-500">{mission.type}</span>
        </div>
        
        <div className="font-mono text-xs uppercase tracking-widest opacity-80">
          STATUS: <span className="text-green-500">{mission.status}</span>
        </div>
        
        <div className="pt-2 border-t border-white/10">
          <div className="font-mono text-xs uppercase tracking-widest opacity-60 mb-2">
            FUNCTION:
          </div>
          <div className="font-mono text-xs opacity-80 leading-relaxed">
            {mission.function}
          </div>
        </div>
        
        <div className="pt-2">
          <div className="font-mono text-xs uppercase tracking-widest opacity-60 mb-2">
            CAPABILITIES:
          </div>
          <ul className="space-y-1">
            {mission.capabilities.map((capability, idx) => (
              <li key={idx} className="font-mono text-xs opacity-80 flex items-start">
                <span className="text-red-500 mr-2">•</span>
                <span>{capability}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
