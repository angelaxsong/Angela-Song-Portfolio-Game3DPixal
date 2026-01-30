
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Settings {
  // EXPERIENCE
  animationsPaused: boolean;
  cameraReset: boolean;
  scrollStateReset: boolean;
  
  // AI MODE
  mode: 'ai-builder' | 'design' | 'system-view';
  
  // MOTION
  motionIntensity: number; // 0-1
  enable3DRotation: boolean;
  enableScrollScrub: boolean;
  enableHoverEffects: boolean;
  
  // DEBUG (hidden by default)
  showGridOverlay: boolean;
  showSectionBounds: boolean;
  showScrollProgress: boolean;
  showFPSCounter: boolean;
  show3DObjectBounds: boolean;
  debugModeEnabled: boolean;
  
  // ACCESSIBILITY
  reduceMotion: boolean;
  increaseTextContrast: boolean;
  largeUIMode: boolean;
  disableParallax: boolean;
  
  // SYSTEM
  muteAudio: boolean;
  enableSystemSounds: boolean;
}

const defaultSettings: Settings = {
  animationsPaused: false,
  cameraReset: false,
  scrollStateReset: false,
  mode: 'ai-builder',
  motionIntensity: 0.5,
  enable3DRotation: true,
  enableScrollScrub: true,
  enableHoverEffects: true,
  showGridOverlay: false,
  showSectionBounds: false,
  showScrollProgress: false,
  showFPSCounter: false,
  show3DObjectBounds: false,
  debugModeEnabled: false,
  reduceMotion: false,
  increaseTextContrast: false,
  largeUIMode: false,
  disableParallax: false,
  muteAudio: false,
  enableSystemSounds: false,
};

interface SettingsContextType {
  settings: Settings;
  updateSetting: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  updateSettings: (updates: Partial<Settings>) => void;
  resetSettings: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

const STORAGE_KEY = 'portfolio_settings';

export const SettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<Settings>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return { ...defaultSettings, ...parsed };
      }
    } catch (error) {
      console.error('Failed to load settings from localStorage:', error);
    }
    return defaultSettings;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (error) {
      console.error('Failed to save settings to localStorage:', error);
    }
  }, [settings]);

  const updateSetting = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const updateSettings = (updates: Partial<Settings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSetting, updateSettings, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within SettingsProvider');
  }
  return context;
};
