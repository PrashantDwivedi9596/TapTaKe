import React from 'react';
import { useStore } from '../../store/useStore';
import { X } from 'lucide-react';

interface SettingsPanelProps {
  onClose: () => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ onClose }) => {
  const { settings, updateSettings } = useStore();

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-fade-in">
      <div className="bg-surface p-8 rounded-xl shadow-2xl w-full max-w-md border border-primary/20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-text">Reading Settings</h2>
          <button onClick={onClose} className="p-2 hover:bg-bg rounded-full text-secondary hover:text-text transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Font Family */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-secondary uppercase tracking-wider">Font Family</label>
            <div className="grid grid-cols-3 gap-2">
              {(['font-serif', 'font-sans', 'font-mono'] as const).map((font) => (
                <button
                  key={font}
                  onClick={() => updateSettings({ fontFamily: font })}
                  className={`p-3 rounded-lg border transition-all ${
                    settings.fontFamily === font
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-secondary/30 text-secondary hover:border-primary/50'
                  } ${font}`}
                >
                  Aa
                </button>
              ))}
            </div>
          </div>

          {/* Font Size */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-secondary uppercase tracking-wider">Font Size</label>
            <div className="grid grid-cols-4 gap-2">
              {(['text-lg', 'text-xl', 'text-2xl', 'text-3xl'] as const).map((size) => (
                <button
                  key={size}
                  onClick={() => updateSettings({ fontSize: size })}
                  className={`p-3 rounded-lg border transition-all flex items-center justify-center ${
                    settings.fontSize === size
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-secondary/30 text-secondary hover:border-primary/50'
                  }`}
                >
                  <span className={size}>A</span>
                </button>
              ))}
            </div>
          </div>

          {/* Calculation Modes */}
          <div className="space-y-4 pt-4 border-t border-secondary/20">
            <div className="space-y-2">
              <label className="text-sm font-medium text-secondary uppercase tracking-wider">WPM Calculation</label>
              <div className="grid grid-cols-2 gap-2">
                {(['characters', 'words'] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => updateSettings({ wpmCalculationMode: mode })}
                    className={`p-3 rounded-lg border transition-all capitalize ${
                      settings.wpmCalculationMode === mode
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-secondary/30 text-secondary hover:border-primary/50'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
              <p className="text-xs text-secondary/70 mt-1">
                {settings.wpmCalculationMode === 'characters'
                  ? 'Standard: 5 characters = 1 word'
                  : 'Counts actual words typed'}
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-secondary uppercase tracking-wider">Accuracy Calculation</label>
              <div className="grid grid-cols-2 gap-2">
                {(['characters', 'words'] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => updateSettings({ accuracyCalculationMode: mode })}
                    className={`p-3 rounded-lg border transition-all capitalize ${
                      settings.accuracyCalculationMode === mode
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-secondary/30 text-secondary hover:border-primary/50'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
              <p className="text-xs text-secondary/70 mt-1">
                {settings.accuracyCalculationMode === 'characters'
                  ? 'Accuracy per character typed'
                  : 'Accuracy based on word completion'}
              </p>
            </div>
          </div>

          {/* Toggles */}
          <div className="space-y-4 pt-4 border-t border-secondary/20">
            <label className="flex items-center justify-between cursor-pointer group">
              <span className="text-text group-hover:text-primary transition-colors">Auto-scroll</span>
              <div
                className={`w-12 h-6 rounded-full p-1 transition-colors ${settings.autoScroll ? 'bg-primary' : 'bg-secondary/30'}`}
                onClick={() => updateSettings({ autoScroll: !settings.autoScroll })}
              >
                <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${settings.autoScroll ? 'translate-x-6' : 'translate-x-0'}`} />
              </div>
            </label>

            <label className="flex items-center justify-between cursor-pointer group">
              <span className="text-text group-hover:text-primary transition-colors">Strict Mode (No Errors)</span>
              <div
                className={`w-12 h-6 rounded-full p-1 transition-colors ${settings.strictMode ? 'bg-primary' : 'bg-secondary/30'}`}
                onClick={() => updateSettings({ strictMode: !settings.strictMode })}
              >
                <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${settings.strictMode ? 'translate-x-6' : 'translate-x-0'}`} />
              </div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
