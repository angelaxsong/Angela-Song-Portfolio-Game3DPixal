
import React, { useState, useEffect } from 'react';
import { ExperienceSection } from './SystemConsole/ExperienceSection';
import { AIModeSection } from './SystemConsole/AIModeSection';
import { MotionSection } from './SystemConsole/MotionSection';
import { DebugSection } from './SystemConsole/DebugSection';
import { AccessibilitySection } from './SystemConsole/AccessibilitySection';
import { SystemSection } from './SystemConsole/SystemSection';
import { useSettings } from '../contexts/SettingsContext';
import { useScrollControl } from '../hooks/useScrollControl';

type Section = 'experience' | 'ai-mode' | 'motion' | 'debug' | 'accessibility' | 'system';

interface SystemConsoleProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SystemConsole: React.FC<SystemConsoleProps> = ({ isOpen, onClose }) => {
  const { settings } = useSettings();
  const [activeSection, setActiveSection] = useState<Section>('experience');
  useScrollControl(isOpen, settings.disableParallax);


  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    // Enable debug mode with Ctrl+D
    const handleDebugToggle = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'd') {
        e.preventDefault();
        // This will be handled by SystemSection component
      }
    };

    window.addEventListener('keydown', handleEsc);
    window.addEventListener('keydown', handleDebugToggle);

    return () => {
      window.removeEventListener('keydown', handleEsc);
      window.removeEventListener('keydown', handleDebugToggle);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const sections: { id: Section; label: string }[] = [
    { id: 'experience', label: 'EXPERIENCE' },
    { id: 'ai-mode', label: 'AI MODE' },
    { id: 'motion', label: 'MOTION' },
    ...(settings.debugModeEnabled ? [{ id: 'debug' as Section, label: 'DEBUG' }] : []),
    { id: 'accessibility', label: 'ACCESSIBILITY' },
    { id: 'system', label: 'SYSTEM' },
  ];

  const renderSection = () => {
    switch (activeSection) {
      case 'experience':
        return <ExperienceSection />;
      case 'ai-mode':
        return <AIModeSection />;
      case 'motion':
        return <MotionSection />;
      case 'debug':
        return <DebugSection />;
      case 'accessibility':
        return <AccessibilitySection />;
      case 'system':
        return <SystemSection />;
      default:
        return <ExperienceSection />;
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-[60]"
        onClick={onClose}
        style={{ backdropFilter: 'blur(2px)' }}
      />

      {/* Menu Panel */}
      <div className="fixed inset-0 z-[61] flex items-center justify-center p-4 pointer-events-none">
        <div
          className="bg-black border-2 border-red-500 max-w-4xl w-full max-h-[90vh] flex flex-col pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="border-b-2 border-red-500 p-4">
            <h2 className="font-pixel text-xl md:text-2xl uppercase tracking-widest text-red-500">
              AI SYSTEM CONSOLE
            </h2>
          </div>

          {/* Content */}
          <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
            {/* Left Navigation */}
            <div className="w-full md:w-48 border-b-2 md:border-b-0 md:border-r-2 border-red-500 p-4 overflow-x-auto md:overflow-y-auto">
              <nav className="flex md:flex-col space-x-2 md:space-x-0 md:space-y-1">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`flex-shrink-0 md:w-full text-left px-3 py-2 uppercase font-mono text-xs md:text-sm transition-colors ${
                      activeSection === section.id
                        ? 'bg-red-500 text-black'
                        : 'text-red-500 hover:bg-red-500/20'
                    }`}
                  >
                    ▶ {section.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Right Content Panel */}
            <div className="flex-1 p-4 md:p-6 overflow-y-auto text-red-500">
              {renderSection()}
            </div>
          </div>

          {/* Footer */}
          <div className="border-t-2 border-red-500 p-4">
            <button
              onClick={onClose}
              className="w-full px-4 py-3 bg-red-500 text-black uppercase font-mono font-bold hover:bg-red-600 transition-colors"
            >
              ▶ RESUME EXPERIENCE
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
