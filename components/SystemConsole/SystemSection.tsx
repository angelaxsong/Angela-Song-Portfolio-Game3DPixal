
import React from 'react';
import { MenuSection } from './MenuSection';
import { useSettings } from '../../contexts/SettingsContext';

export const SystemSection: React.FC = () => {
  const { settings, updateSetting } = useSettings();

  return (
    <MenuSection title="SYSTEM">
      <div className="space-y-2 font-mono text-sm uppercase">
        <div>SYSTEM STATUS: <span className="text-green-500">ONLINE</span></div>
        <div>BUILD: v1.0.0</div>
        <div>ENGINE: THREE.JS + GSAP</div>
      </div>

      <div className="pt-4 space-y-3">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={settings.muteAudio}
            onChange={(e) => updateSetting('muteAudio', e.target.checked)}
            className="w-4 h-4 border-2 border-current accent-current"
          />
          <span className="font-mono text-sm uppercase">Mute Audio</span>
        </label>

        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={settings.enableSystemSounds}
            onChange={(e) => updateSetting('enableSystemSounds', e.target.checked)}
            className="w-4 h-4 border-2 border-current accent-current"
          />
          <span className="font-mono text-sm uppercase">Enable System Sounds</span>
        </label>

        <button
          onClick={() => {
            // Reload assets - placeholder for future implementation
            window.location.reload();
          }}
          className="w-full text-left px-3 py-2 border-2 border-current uppercase font-mono text-sm hover:bg-current hover:text-black transition-colors"
        >
          Reload Assets
        </button>

        <label className="flex items-center gap-3 cursor-pointer pt-2">
          <input
            type="checkbox"
            checked={settings.debugModeEnabled}
            onChange={(e) => updateSetting('debugModeEnabled', e.target.checked)}
            className="w-4 h-4 border-2 border-current accent-current"
          />
          <span className="font-mono text-xs uppercase opacity-60">Enable Debug Mode</span>
        </label>
      </div>

      <div className="pt-4 border-t-2 border-current">
        <p className="font-mono text-xs uppercase opacity-60">
          DESIGNED & BUILT BY ANGELA SONG
        </p>
      </div>
    </MenuSection>
  );
};
