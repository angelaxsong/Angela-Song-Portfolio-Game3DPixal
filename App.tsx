
import React, { useState, useEffect } from 'react';
import { SettingsProvider, useSettings } from './contexts/SettingsContext';
import { Hero } from './components/Hero';
import { ProjectList } from './components/ProjectList';
import { Navigation } from './components/Navigation';
import { ThreeScene } from './components/ThreeScene';
import { StudioAI } from './components/StudioAI';
import { Footer } from './components/Footer';
import { ExperienceModeSection } from './components/ExperienceModeSection';
import { RedBannerSection } from './components/RedBannerSection';
import { SystemConsole } from './components/SystemConsole';
import { KineticBackground } from './components/KineticBackground';
import { SystemGrid } from './components/SystemGrid';

const AppContent: React.FC = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false }));
  const [isExperienceMode, setIsExperienceMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { settings } = useSettings();
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleExperienceModeVisibility = (isVisible: boolean) => {
    setIsExperienceMode(isVisible);
    // Update body background color
    if (isVisible) {
      document.body.style.backgroundColor = '#000000';
      document.body.style.transition = 'background-color 0.8s ease-in-out';
    } else {
      document.body.style.backgroundColor = '#005bff';
      document.body.style.transition = 'background-color 0.8s ease-in-out';
    }
  };

  return (
    <div className={`relative min-h-screen selection:bg-white selection:text-blue-600 transition-colors duration-800 ${
      isExperienceMode ? 'bg-black' : 'bg-[#005bff]'
    }`}>
      {/* 3D Background Layer - Top Layer */}
      <div className="fixed inset-0 z-[50] pointer-events-none">
        <ThreeScene 
          paused={settings.animationsPaused} 
          enableRotation={settings.enable3DRotation}
        />
      </div>

      {/* Main UI Overlay */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navigation time={time} onMenuClick={() => setIsMenuOpen(true)} />
        
        <main className="flex-grow px-6 md:px-12 pt-24 pb-12">
          <Hero />
          <ProjectList />
          
          {/* Experience Mode Section */}
          <ExperienceModeSection onVisibilityChange={handleExperienceModeVisibility} />
          
          {/* Red Banner Section */}
          <RedBannerSection />
        </main>

        <Footer />
        
        {/* Floating AI Helper */}
        <StudioAI />
      </div>

      {/* System Console Menu */}
      <SystemConsole isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <SettingsProvider>
      <AppContent />
    </SettingsProvider>
  );
};

export default App;
