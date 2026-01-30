
import React from 'react';
import { MenuSection } from './MenuSection';
import { useSettings } from '../../contexts/SettingsContext';
import { useAnimationControl } from '../../hooks/useAnimationControl';

export const ExperienceSection: React.FC = () => {
  const { settings, updateSetting } = useSettings();
  const { resetCamera, resetScrollState, restartExperience } = useAnimationControl(settings.animationsPaused);

  return (
    <MenuSection title="EXPERIENCE">
      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={settings.animationsPaused}
          onChange={(e) => updateSetting('animationsPaused', e.target.checked)}
          className="w-4 h-4 border-2 border-current accent-current"
        />
        <span className="font-mono text-sm uppercase">Pause Animations</span>
      </label>

      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={!settings.animationsPaused}
          onChange={(e) => updateSetting('animationsPaused', !e.target.checked)}
          className="w-4 h-4 border-2 border-current accent-current"
        />
        <span className="font-mono text-sm uppercase">Resume Animations</span>
      </label>

      <button
        onClick={() => {
          resetCamera();
          updateSetting('cameraReset', true);
          setTimeout(() => updateSetting('cameraReset', false), 100);
        }}
        className="w-full text-left px-3 py-2 border-2 border-current uppercase font-mono text-sm hover:bg-current hover:text-black transition-colors"
      >
        Reset Camera View
      </button>

      <button
        onClick={() => {
          resetScrollState();
          updateSetting('scrollStateReset', true);
          setTimeout(() => updateSetting('scrollStateReset', false), 100);
        }}
        className="w-full text-left px-3 py-2 border-2 border-current uppercase font-mono text-sm hover:bg-current hover:text-black transition-colors"
      >
        Reset Scroll State
      </button>

      <button
        onClick={restartExperience}
        className="w-full text-left px-3 py-2 border-2 border-current uppercase font-mono text-sm hover:bg-current hover:text-black transition-colors"
      >
        Restart Experience
      </button>
    </MenuSection>
  );
};
