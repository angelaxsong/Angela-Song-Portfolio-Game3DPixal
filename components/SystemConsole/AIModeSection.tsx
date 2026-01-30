
import React from 'react';
import { MenuSection } from './MenuSection';
import { useSettings } from '../../contexts/SettingsContext';

export const AIModeSection: React.FC = () => {
  const { settings, updateSetting } = useSettings();

  return (
    <MenuSection title="AI MODE">
      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="radio"
          name="ai-mode"
          checked={settings.mode === 'ai-builder'}
          onChange={() => updateSetting('mode', 'ai-builder')}
          className="w-4 h-4 border-2 border-current accent-current"
        />
        <span className="font-mono text-sm uppercase">AI Builder Mode</span>
      </label>

      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="radio"
          name="ai-mode"
          checked={settings.mode === 'design'}
          onChange={() => updateSetting('mode', 'design')}
          className="w-4 h-4 border-2 border-current accent-current"
        />
        <span className="font-mono text-sm uppercase">Design Mode</span>
      </label>

      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="radio"
          name="ai-mode"
          checked={settings.mode === 'system-view'}
          onChange={() => updateSetting('mode', 'system-view')}
          className="w-4 h-4 border-2 border-current accent-current"
        />
        <span className="font-mono text-sm uppercase">System View</span>
      </label>
    </MenuSection>
  );
};
