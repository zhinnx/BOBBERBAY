import React, { useEffect } from 'react';
import { WoodPanel, WoodButton } from './WoodPanel';
import { TierBadge } from './TierBadge';
import { playTierCatchSFX, playUiClickSFX } from '../../audio/soundEngine';
import confetti from 'canvas-confetti';

export function CatchRevealModal({ fish, onClose }) {
  useEffect(() => {
    if (fish) {
      playTierCatchSFX(fish.tier);

      // Trigger Confetti for Epic, Legend, Mythos, Secret
      if (['EPIC', 'LEGEND', 'MYTHOS', 'SECRET'].includes(fish.tier)) {
        confetti({
          particleCount: fish.tier === 'SECRET' ? 200 : 100,
          spread: 80,
          origin: { y: 0.6 }
        });
      }
    }
  }, [fish]);

  if (!fish) return null;

  return (
    <div className="modal-overlay">
      <div className="dockside-panel" style={{ width: '450px', textAlign: 'center' }}>
        <h2 className="text-cartoon text-gold" style={{ fontSize: '2rem', margin: '0 0 10px 0' }}>
          🎉 TANGKAPAN HEBAT!
        </h2>

        <div style={{ margin: '10px 0' }}>
          <TierBadge tierId={fish.tier} />
        </div>

        <h3 className="text-cartoon" style={{ fontSize: '1.6rem', margin: '10px 0 6px 0' }}>
          {fish.name}
        </h3>

        <div style={{ background: '#5C3A1E', padding: '14px', borderRadius: '12px', border: '2px solid #381E0B', margin: '14px 0' }}>
          <div style={{ fontSize: '1.1rem', color: '#FFF4D6', marginBottom: '6px' }}>
            Panjang: <strong>{fish.sizeCm} cm</strong> | Berat: <strong>{fish.weightKg} kg</strong>
          </div>
          <div style={{ fontSize: '1rem', color: '#FFE600', fontWeight: 800 }}>
            Base Value: 🐚 {fish.baseValue} Kerang
          </div>
        </div>

        <WoodButton color="green" onClick={() => { playUiClickSFX(); onClose(); }} style={{ width: '100%', fontSize: '1.2rem' }}>
          Simpan Ke Akuarium ✓
        </WoodButton>
      </div>
    </div>
  );
}
