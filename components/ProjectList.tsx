
import React from 'react';

const PROJECTS = [
  { id: '01', name: 'ALGOLX AI', category: 'AI SYSTEMS', year: '2025', url: '#', linkText: 'ENTER QUEST →' },
  { id: '04', name: 'FIS / ATELIO', category: 'PRICING & BILLING', year: '2023', url: '#', linkText: 'VIEW LEVEL →' },
  { id: '03', name: 'AMAZON ADS', category: 'FINTECH SYSTEMS', year: '2021', url: '#', linkText: 'VIEW LEVEL →' },
  { id: '02', name: 'DISNEY GENIE', category: 'EXPERIENCE UX', year: '2022', url: '#', linkText: 'VIEW LEVEL →' },
];

export const ProjectList: React.FC = () => {
  return (
    <section className="border-t border-white/30">
      {PROJECTS.map((project, idx) => (
        <a 
          key={project.id} 
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group block border-b border-white/30 py-6 md:py-8 transition-all hover:bg-white/10"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 items-center gap-4">
            <div className="flex items-center gap-4">
              <span className="text-xs opacity-50 font-mono">{project.id}</span>
              <span className="font-pixel text-xl md:text-2xl group-hover:translate-x-2 transition-transform">
                {project.name}
              </span>
            </div>
            
            <div className="hidden md:block text-sm opacity-80 uppercase tracking-widest font-mono">
              {project.category}
            </div>

            <div className="hidden md:block text-sm opacity-80 font-mono text-center">
              {project.year}
            </div>

            <div className="text-right font-mono text-xs opacity-60 group-hover:opacity-100 transition-opacity truncate">
              {project.linkText || project.url}
            </div>
          </div>
        </a>
      ))}
    </section>
  );
};
