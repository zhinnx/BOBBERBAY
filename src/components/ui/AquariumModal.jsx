import React, { useState, useEffect } from 'react';
import { WoodPanel, WoodButton } from './WoodPanel';
import { TierBadge } from './TierBadge';
import { FISH_TIERS } from '../../data/fishes';
import { playUiClickSFX } from '../../audio/soundEngine';

export function AquariumModal({ aquarium = [], sellFishFromAquarium, onClose }) {
  const [tierFilter, setTierFilter] = useState('ALL');
  const [selectedFish, setSelectedFish] = useState(null);
  const [sellConfirmFish, setSellConfirmFish] = useState(null);
  const [countdown, setCountdown] = useState(5);

  // 5-Second Countdown Cooldown timer for "Yakin Jual" confirmation button
  useEffect(() => {
    if (!sellConfirmFish) {
      setCountdown(5);
      return;
    }
    setCountdown(5);
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [sellConfirmFish]);

  const filteredFishes = aquarium.filter(f => tierFilter === 'ALL' || f.tier === tierFilter);

  const handleConfirmSell = async () => {
    if (!sellConfirmFish || countdown > 0) return;
    playUiClickSFX();
    await sellFishFromAquarium(sellConfirmFish.id);
    setSellConfirmFish(null);
    setSelectedFish(null);
  };

  return (
    <WoodPanel title="🐟 Akuarium Koleksi Ikan" onClose={onClose} width="720px">
      {/* Tier Filter Bar */}
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' }}>
        <WoodButton 
          color={tierFilter === 'ALL' ? 'blue' : 'yellow'} 
          onClick={() => { playUiClickSFX(); setTierFilter('ALL'); }}
          style={{ padding: '4px 10px', fontSize: '0.85rem' }}
        >
          Semua ({aquarium.length})
        </WoodButton>
        {Object.keys(FISH_TIERS).map(tKey => (
          <WoodButton 
            key={tKey} 
            color={tierFilter === tKey ? 'blue' : 'yellow'} 
            onClick={() => { playUiClickSFX(); setTierFilter(tKey); }}
            style={{ padding: '4px 10px', fontSize: '0.85rem' }}
          >
            {tKey}
          </WoodButton>
        ))}
      </div>

      {/* Grid of Fishes */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '12px', maxHeight: '50vh', overflowY: 'auto' }}>
        {filteredFishes.map(fish => {
          const estimatedValue = Math.round(fish.baseValue * (0.8 + (fish.sizeCm / 100)));
          return (
            <div 
              key={fish.id} 
              style={{ background: '#5C3A1E', padding: '10px', borderRadius: '12px', border: '2px solid #381E0B', cursor: 'pointer', textAlign: 'center' }}
              onClick={() => { playUiClickSFX(); setSelectedFish(fish); }}
            >
              <div style={{ marginBottom: '6px' }}>
                <TierBadge tierId={fish.tier} />
              </div>
              <h4 className="text-cartoon" style={{ margin: '4px 0', fontSize: '1rem' }}>{fish.name}</h4>
              <div style={{ fontSize: '0.85rem', color: '#FFF4D6' }}>{fish.sizeCm} cm | {fish.weightKg} kg</div>
              <div style={{ fontSize: '0.85rem', color: '#FFE600', fontWeight: 800, marginTop: '4px' }}>
                🐚 {estimatedValue}
              </div>
            </div>
          );
        })}
        {filteredFishes.length === 0 && (
          <p style={{ color: '#D9A566', gridColumn: '1/-1', textAlign: 'center', padding: '20px' }}>
            Belum ada ikan di kategori ini. Mulai memancing sekarang!
          </p>
        )}
      </div>

      {/* Selected Fish Detail Modal */}
      {selectedFish && !sellConfirmFish && (
        <div className="modal-overlay" onClick={() => setSelectedFish(null)}>
          <div className="dockside-panel" style={{ width: '400px' }} onClick={e => e.stopPropagation()}>
            <div className="dockside-panel-header">
              <h3 className="text-cartoon" style={{ margin: 0 }}>{selectedFish.name}</h3>
              <button className="dockside-btn dockside-btn-red" style={{ padding: '2px 8px' }} onClick={() => setSelectedFish(null)}>✕</button>
            </div>
            <div style={{ textAlign: 'center', margin: '14px 0' }}>
              <TierBadge tierId={selectedFish.tier} />
            </div>
            <div style={{ background: '#5C3A1E', padding: '12px', borderRadius: '10px', fontSize: '0.9rem', color: '#FFF4D6' }}>
              <div>Ukuran Panjang: <strong>{selectedFish.sizeCm} cm</strong></div>
              <div>Berat: <strong>{selectedFish.weightKg} kg</strong></div>
              <div>Tanggal Tangkap: {new Date(selectedFish.caughtAt).toLocaleDateString()}</div>
              <div>Nilai Estimasi Jual: <strong style={{ color: '#FFE600' }}>🐚 {Math.round(selectedFish.baseValue * (0.8 + (selectedFish.sizeCm / 100)))}</strong></div>
            </div>
            <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
              <WoodButton color="red" onClick={() => { playUiClickSFX(); setSellConfirmFish(selectedFish); }} style={{ width: '100%' }}>
                Jual Ikan
              </WoodButton>
            </div>
          </div>
        </div>
      )}

      {/* 5-Second Cooldown Sell Confirmation Dialog */}
      {sellConfirmFish && (
        <div className="modal-overlay">
          <div className="dockside-panel" style={{ width: '420px', textAlign: 'center' }}>
            <h3 className="text-cartoon" style={{ color: '#EF4444', margin: '0 0 10px 0' }}>⚠️ Konfirmasi Jual</h3>
            <p style={{ color: '#FFF4D6', fontSize: '0.95rem' }}>
              Yakin jual <strong>{sellConfirmFish.name}</strong> ({sellConfirmFish.sizeCm} cm) seharga <span style={{ color: '#FFE600', fontWeight: 800 }}>🐚 {Math.round(sellConfirmFish.baseValue * (0.8 + (sellConfirmFish.sizeCm / 100)))}</span>?
              <br/><br/>
              Aksi ini tidak bisa dibatalkan!
            </p>

            <div style={{ display: 'flex', gap: '12px', marginTop: '18px', justifyContent: 'center' }}>
              <WoodButton 
                color="red" 
                disabled={countdown > 0} 
                onClick={handleConfirmSell}
                style={{ width: '150px' }}
              >
                {countdown > 0 ? `Yakin (${countdown}s)` : 'Yakin Jual'}
              </WoodButton>

              <WoodButton 
                color="blue" 
                onClick={() => { playUiClickSFX(); setSellConfirmFish(null); }}
                style={{ width: '150px' }}
              >
                Batal
              </WoodButton>
            </div>
          </div>
        </div>
      )}
    </WoodPanel>
  );
}
