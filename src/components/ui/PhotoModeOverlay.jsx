import React from 'react';
import { WoodButton } from './WoodPanel';
import { playUiClickSFX } from '../../audio/soundEngine';

export function PhotoModeOverlay({ onClose }) {
  const handleCapturePhoto = () => {
    playUiClickSFX();
    // Capture Canvas screenshot
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `BOBBER_BAY_PHOTO_${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    }
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 90, pointerEvents: 'none' }}>
      {/* Viewfinder Corner Guides */}
      <div style={{ position: 'absolute', top: '20px', left: '20px', width: '40px', height: '40px', borderTop: '4px solid #FFF', borderLeft: '4px solid #FFF' }} />
      <div style={{ position: 'absolute', top: '20px', right: '20px', width: '40px', height: '40px', borderTop: '4px solid #FFF', borderRight: '4px solid #FFF' }} />
      <div style={{ position: 'absolute', bottom: '20px', left: '20px', width: '40px', height: '40px', borderBottom: '4px solid #FFF', borderLeft: '4px solid #FFF' }} />
      <div style={{ position: 'absolute', bottom: '20px', right: '20px', width: '40px', height: '40px', borderBottom: '4px solid #FFF', borderRight: '4px solid #FFF' }} />

      {/* Mode Foto Title Badge */}
      <div style={{ position: 'absolute', top: '20px', left: '50%', transform: 'translateX(-50%)', background: 'rgba(0,0,0,0.6)', padding: '6px 16px', borderRadius: '12px', color: '#FFF', fontWeight: 800 }}>
        📷 MODE FOTO
      </div>

      {/* Controls */}
      <div style={{ position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '16px', pointerEvents: 'auto' }}>
        <WoodButton color="yellow" onClick={handleCapturePhoto}>
          📸 Jepret & Simpan Foto
        </WoodButton>

        <WoodButton color="red" onClick={() => { playUiClickSFX(); onClose(); }}>
          Keluar Mode Foto
        </WoodButton>
      </div>
    </div>
  );
}
