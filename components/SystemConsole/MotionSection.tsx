
import React from 'react';
import { MenuSection } from './MenuSection';
import { useSettings } from '../../contexts/SettingsContext';

export const MotionSection: React.FC = () => {
  const { settings, updateSetting } = useSettings();

  return (
    <MenuSection title="MOTION">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-mono text-sm uppercase">Motion Intensity</span>
          <span className="font-mono text-xs">{Math.round(settings.motionIntensity * 100)}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={settings.motionIntensity}
          onChange={(e) => updateSetting('motionIntensity', parseFloat(e.target.value))}
          className="w-full h-2 bg-current opacity-30 accent-current"
        />
        <div className="flex justify-between text-xs font-mono uppercase opacity-60">
          <span>Low</span>
          <span>High</span>
        </div>
      </div>

      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={settings.enable3DRotation}
          onChange={(e) => updateSetting('enable3DRotation', e.target.checked)}
          className="w-4 h-4 border-2 border-current accent-current"
        />
        <span className="font-mono text-sm uppercase">Enable 3D Rotation</span>
      </label>

      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={settings.enableScrollScrub}
          onChange={(e) => updateSetting('enableScrollScrub', e.target.checked)}
          className="w-4 h-4 border-2 border-current accent-current"
        />
        <span className="font-mono text-sm uppercase">Enable Scroll Scrub</span>
      </label>

      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={settings.enableHoverEffects}
          onChange={(e) => updateSetting('enableHoverEffects', e.target.checked)}
          className="w-4 h-4 border-2 border-current accent-current"
        />
        <span className="font-mono text-sm uppercase">Enable Hover Effects</span>
      </label>
    </MenuSection>
  );
};
