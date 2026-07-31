import React, { useState } from 'react';
import { WoodPanel, WoodButton } from './WoodPanel';
import { GRAPHICS_PRESETS } from '../../data/graphicsPresets';
import { setMuted, playUiClickSFX } from '../../audio/soundEngine';

export function SettingsModal({ player, setGraphicsPreset, onClose }) {
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const currentPresetId = player?.graphicsPresetId || 'better_smooth';

  const toggleMute = () => {
    const next = !isAudioMuted;
    setIsAudioMuted(next);
    setMuted(next);
    playUiClickSFX();
  };

  return (
    <WoodPanel title="⚙️ Pengaturan Game & Grafik" onClose={onClose} width="620px">
      {/* Sound Settings */}
      <div style={{ background: '#5C3A1E', padding: '12px', borderRadius: '12px', marginBottom: '16px', border: '2px solid #381E0B' }}>
        <h4 className="text-cartoon" style={{ margin: '0 0 8px 0' }}>🔊 Suara & SFX</h4>
        <WoodButton color={isAudioMuted ? 'red' : 'green'} onClick={toggleMute}>
          {isAudioMuted ? '🔇 Audio Dimatikan' : '🔊 Audio Nyala'}
        </WoodButton>
      </div>

      {/* 8-Tier Graphics Preset Selection */}
      <div style={{ background: '#5C3A1E', padding: '12px', borderRadius: '12px', border: '2px solid #381E0B' }}>
        <h4 className="text-cartoon" style={{ margin: '0 0 4px 0' }}>🎨 Pengaturan Grafik (8 Tier)</h4>
        <p style={{ fontSize: '0.8rem', color: '#FFF4D6', margin: '0 0 12px 0' }}>
          Pilih tier grafik yang paling sesuai dengan kemampuan HP/PC Anda:
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '10px', maxHeight: '40vh', overflowY: 'auto' }}>
          {GRAPHICS_PRESETS.map(preset => {
            const isSelected = currentPresetId === preset.id;
            return (
              <div 
                key={preset.id} 
                style={{ 
                  background: isSelected ? '#8B5A2B' : '#472C15', 
                  padding: '10px', 
                  borderRadius: '10px', 
                  border: isSelected ? '3px solid #FFC93C' : '2px solid #381E0B' 
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <span style={{ fontWeight: 800, fontSize: '0.95rem', color: '#FFE600' }}>
                    {preset.name} {preset.isDefault ? '(DEFAULT)' : ''}
                  </span>
                  {isSelected && <span style={{ color: '#22C55E', fontWeight: 800, fontSize: '0.8rem' }}>Dipakai ✓</span>}
                </div>
                <p style={{ fontSize: '0.75rem', color: '#FFF4D6', margin: '4px 0 8px 0' }}>{preset.description}</p>
                {!isSelected && (
                  <WoodButton 
                    color="yellow" 
                    onClick={() => { playUiClickSFX(); setGraphicsPreset(preset.id); }}
                    style={{ padding: '2px 8px', fontSize: '0.8rem', width: '100%' }}
                  >
                    Pilih Preset
                  </WoodButton>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </WoodPanel>
  );
}
