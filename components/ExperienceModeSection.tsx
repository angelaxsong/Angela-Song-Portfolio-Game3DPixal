
import React, { useEffect, useRef, useState } from 'react';
import { SystemGrid } from './SystemGrid';
import { KineticBackground } from './KineticBackground';
import { LevelEntry } from './LevelEntry';
import { MissionList } from './MissionList';
import { useSettings } from '../contexts/SettingsContext';

const ABILITIES = [
  {
    id: "ABILITY 01",
    name: "SYSTEM THINKING",
    type: "STRATEGIC DESIGN",
    status: "MASTERED",
    function: "Translate complex user needs, business goals, and AI constraints into clear, scalable systems.",
    capabilities: [
      "Information Architecture & Interaction Models",
      "High-impact product decision-making",
      "Multi-platform & multi-region UX reasoning"
    ]
  },
  {
    id: "ABILITY 02",
    name: "DESIGN CRAFT",
    type: "VISUAL & INTERACTION",
    status: "MASTERED",
    function: "Design intuitive, polished experiences that make complex AI workflows feel simple and fluid.",
    capabilities: [
      "System-aware UI & interaction design",
      "Desktop & OS-integrated experiences",
      "High-fidelity execution at scale"
    ]
  },
  {
    id: "ABILITY 03",
    name: "AI PRODUCT FLUENCY",
    type: "GENERATIVE AI",
    status: "MASTERED",
    function: "Leverage AI not just as an output, but as a core design material and collaborator.",
    capabilities: [
      "LLM-driven interaction design",
      "Agentic & multi-step AI workflows",
      "Data-informed UX decisions"
    ]
  },
  {
    id: "ABILITY 04",
    name: "VIBE CODING",
    type: "RAPID PROTOTYPING",
    status: "ACTIVE",
    function: "Prototype, learn, and iterate at speed using emerging tools and AI-assisted workflows.",
    capabilities: [
      "Rapid concept-to-prototype execution",
      "Adapting processes in fast-changing systems",
      "Continuous learning mindset"
    ]
  },
  {
    id: "ABILITY 05",
    name: "CROSS-FUNCTIONAL LEADERSHIP",
    type: "TEAM ALIGNMENT",
    status: "MASTERED",
    function: "Align product, engineering, research, data, and marketing around user-first outcomes.",
    capabilities: [
      "Influencing without authority",
      "Driving clarity in complex environments",
      "Championing user-centered design"
    ]
  }
];

interface ExperienceModeSectionProps {
  onVisibilityChange: (isVisible: boolean) => void;
}

export const ExperienceModeSection: React.FC<ExperienceModeSectionProps> = ({ onVisibilityChange }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { settings } = useSettings();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const visible = entry.isIntersecting && entry.intersectionRatio > 0.1;
          setIsVisible(visible);
          onVisibilityChange(visible);
        });
      },
      {
        threshold: [0, 0.1, 0.5, 1],
        rootMargin: '-100px 0px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [onVisibilityChange]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen py-24 md:py-32 px-6 md:px-12"
      style={{
        background: '#000000',
        color: '#ffffff'
      }}
    >
      {/* System Grid Overlay */}
      <SystemGrid visible={settings.showGridOverlay || settings.debugModeEnabled} />
      
      {/* Kinetic Background */}
      <KineticBackground disabled={settings.disableParallax} />
      
      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Level Entry */}
        <LevelEntry isVisible={isVisible} />
        
        {/* Ability List */}
        <MissionList missions={ABILITIES} />
      </div>
    </section>
  );
};
