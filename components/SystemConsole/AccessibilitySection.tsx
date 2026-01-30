
import React from 'react';
import { MenuSection } from './MenuSection';
import { useSettings } from '../../contexts/SettingsContext';

export const AccessibilitySection: React.FC = () => {
  const { settings, updateSetting } = useSettings();

  return (
    <MenuSection title="ACCESSIBILITY">
      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={settings.reduceMotion}
          onChange={(e) => updateSetting('reduceMotion', e.target.checked)}
          className="w-4 h-4 border-2 border-current accent-current"
        />
        <span className="font-mono text-sm uppercase">Reduce Motion</span>
      </label>

      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={settings.increaseTextContrast}
          onChange={(e) => updateSetting('increaseTextContrast', e.target.checked)}
          className="w-4 h-4 border-2 border-current accent-current"
        />
        <span className="font-mono text-sm uppercase">Increase Text Contrast</span>
      </label>

      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={settings.largeUIMode}
          onChange={(e) => updateSetting('largeUIMode', e.target.checked)}
          className="w-4 h-4 border-2 border-current accent-current"
        />
        <span className="font-mono text-sm uppercase">Large UI Mode</span>
      </label>

      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={settings.disableParallax}
          onChange={(e) => updateSetting('disableParallax', e.target.checked)}
          className="w-4 h-4 border-2 border-current accent-current"
        />
        <span className="font-mono text-sm uppercase">Disable Parallax</span>
      </label>
    </MenuSection>
  );
};
