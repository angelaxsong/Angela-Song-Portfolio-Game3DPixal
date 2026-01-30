
import React from 'react';
import { MenuSection } from './MenuSection';
import { useSettings } from '../../contexts/SettingsContext';

export const DebugSection: React.FC = () => {
  const { settings, updateSetting } = useSettings();

  if (!settings.debugModeEnabled) {
    return null;
  }

  return (
    <MenuSection title="DEBUG">
      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={settings.showGridOverlay}
          onChange={(e) => updateSetting('showGridOverlay', e.target.checked)}
          className="w-4 h-4 border-2 border-current accent-current"
        />
        <span className="font-mono text-sm uppercase">Show Grid Overlay</span>
      </label>

      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={settings.showSectionBounds}
          onChange={(e) => updateSetting('showSectionBounds', e.target.checked)}
          className="w-4 h-4 border-2 border-current accent-current"
        />
        <span className="font-mono text-sm uppercase">Show Section Bounds</span>
      </label>

      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={settings.showScrollProgress}
          onChange={(e) => updateSetting('showScrollProgress', e.target.checked)}
          className="w-4 h-4 border-2 border-current accent-current"
        />
        <span className="font-mono text-sm uppercase">Show Scroll Progress</span>
      </label>

      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={settings.showFPSCounter}
          onChange={(e) => updateSetting('showFPSCounter', e.target.checked)}
          className="w-4 h-4 border-2 border-current accent-current"
        />
        <span className="font-mono text-sm uppercase">Show FPS Counter</span>
      </label>

      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={settings.show3DObjectBounds}
          onChange={(e) => updateSetting('show3DObjectBounds', e.target.checked)}
          className="w-4 h-4 border-2 border-current accent-current"
        />
        <span className="font-mono text-sm uppercase">Show 3D Object Bounds</span>
      </label>
    </MenuSection>
  );
};
