import React from 'react';
import { WoodPanel } from './WoodPanel';
import { TierBadge } from './TierBadge';
import { FISH_SPECIES } from '../../data/fishes';

export function CodexModal({ codex = [], onClose }) {
  const caughtCount = codex.length;
  const totalCount = FISH_SPECIES.length;

  return (
    <WoodPanel title="📖 Buku Indeks Spesies Ikan" onClose={onClose} width="720px">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        <span style={{ fontSize: '1rem', color: '#FFF4D6' }}>
          Progres Terkumpul: <strong style={{ color: '#FFE600' }}>{caughtCount} / {totalCount}</strong> ({Math.round((caughtCount / totalCount) * 100)}%)
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: '12px', maxHeight: '55vh', overflowY: 'auto' }}>
        {FISH_SPECIES.map(species => {
          const isCaught = codex.includes(species.id);

          if (!isCaught) {
            // Uncaught state: 100% Black Silhouette + "???" Name
            return (
              <div key={species.id} style={{ background: '#381E0B', padding: '12px', borderRadius: '12px', border: '2px solid #271306', textAlign: 'center', opacity: 0.8 }}>
                <div style={{ width: '60px', height: '60px', background: '#000000', borderRadius: '50%', margin: '0 auto 8px auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '1.5rem', color: '#52525B' }}>?</span>
                </div>
                <h4 className="text-cartoon" style={{ margin: '4px 0', color: '#9CA3AF' }}>???</h4>
                <div style={{ fontSize: '0.75rem', color: '#6B7280', marginTop: '6px' }}>Belum Ditangkap</div>
              </div>
            );
          }

          // Caught state: Full details
          return (
            <div key={species.id} style={{ background: '#5C3A1E', padding: '12px', borderRadius: '12px', border: '2px solid #381E0B', textAlign: 'center' }}>
              <div style={{ marginBottom: '6px' }}>
                <TierBadge tierId={species.tier} />
              </div>
              <h4 className="text-cartoon" style={{ margin: '4px 0', fontSize: '1rem' }}>{species.name}</h4>
              <p style={{ fontSize: '0.75rem', color: '#FFF4D6', margin: '6px 0', height: '36px', overflow: 'hidden' }}>
                {species.description}
              </p>
              <div style={{ fontSize: '0.75rem', color: '#D9A566' }}>
                Ukuran: {species.minSizeCm} - {species.maxSizeCm} cm
              </div>
            </div>
          );
        })}
      </div>
    </WoodPanel>
  );
}
