
import React from 'react';
import { MissionCard } from './MissionCard';

interface Ability {
  id: string;
  name: string;
  type: string;
  status: string;
  function: string;
  capabilities: string[];
}

interface MissionListProps {
  missions: Ability[];
}

export const MissionList: React.FC<MissionListProps> = ({ missions }) => {
  return (
    <div className="relative">
      <div className="mb-6 md:mb-8">
        <h2 className="font-pixel text-3xl md:text-5xl uppercase mb-2">ACTIVE ABILITIES</h2>
        <div className="font-mono text-xs uppercase tracking-widest opacity-60">
          SCROLL → TO INSPECT
        </div>
      </div>
      
      <div 
        className="overflow-x-auto overflow-y-visible pb-6 md:pb-8 mission-scroll"
        style={{ width: '100%' }}
      >
        <div className="flex gap-4 md:gap-6" style={{ width: 'max-content' }}>
          {missions.map((mission, index) => (
            <MissionCard key={mission.id} mission={mission} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};
