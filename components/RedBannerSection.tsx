
import React from 'react';
import { SystemMarkings } from './SystemMarkings';

interface RedBannerSectionProps {
  title?: string;
  bodyText?: string[];
}

export const RedBannerSection: React.FC<RedBannerSectionProps> = ({ 
  title = "DESIGN+DEVELOP",
  bodyText = [
    "I collaborate with agencies and designers to craft memorable user experiences, bringing their vision to life with a nice touch of animation.",
    "I started with Dreamweaver, played with Flash and ActionScript, did back-end dev from scratch, worked with all kinds of CMS, focused on creative dev, worked on 140+ projects, led a team of 10 designers and developers, founded Waaark and incredibles.dev, won a few awards, and keep pushing boundaries in digital design."
  ]
}) => {
  return (
    <section 
      className="relative min-h-screen py-24 md:py-32 px-6 md:px-12"
      style={{ background: '#FF0000' }}
    >
      {/* Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none system-grid-red" />
      
      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Title Section */}
        <div className="mb-12 md:mb-16">
          {/* System Markings Above Title */}
          <SystemMarkings variant="above" />
          
          {/* Main Title */}
          <h2 className="font-pixel text-6xl md:text-9xl uppercase leading-none text-black text-center select-none">
            {title}
          </h2>
          
          {/* System Markings Below Title */}
          <SystemMarkings variant="below" />
        </div>
        
        {/* Body Text (Right Column) */}
        <div className="max-w-2xl ml-auto mt-12 md:mt-16 space-y-6">
          {bodyText.map((paragraph, i) => (
            <p 
              key={i} 
              className="font-mono text-white text-sm md:text-base leading-relaxed opacity-90"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};
