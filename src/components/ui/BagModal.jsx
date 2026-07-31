import React, { useState } from 'react';
import { WoodPanel, WoodButton } from './WoodPanel';
import { RODS, REELS, LINES, HOOKS, BAITS, BOBBERS } from '../../data/equipment';
import { POTIONS } from '../../data/potions';
import { playUiClickSFX } from '../../audio/soundEngine';

export function BagModal({ player, equipItem, selectBait, usePotion, onClose }) {
  const [tab, setTab] = useState('equipped'); // 'equipped', 'bait', 'potion'

  const activePotions = player?.activePotions || [];

  return (
    <WoodPanel title="🎒 Tas Perlengkapan & Potion" onClose={onClose} width="650px">
      {/* Active Potions Header */}
      {activePotions.length > 0 && (
        <div style={{ background: '#3B0764', padding: '10px 16px', borderRadius: '12px', marginBottom: '14px', border: '2px solid #A855F7' }}>
          <h4 className="text-cartoon" style={{ margin: '0 0 6px 0', color: '#F5D0FE' }}>🧪 Potion Aktif Sekarang:</h4>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {activePotions.map(ap => {
              const remainingSec = Math.max(0, Math.floor((ap.expiresAt - Date.now()) / 1000));
              const potObj = POTIONS.find(p => p.id === ap.id);
              return (
                <div key={ap.id} style={{ background: '#581C87', padding: '6px 12px', borderRadius: '8px', fontSize: '0.85rem' }}>
                  <span style={{ fontWeight: 800 }}>{potObj?.name || ap.type}:</span> +{Math.round(ap.bonus * 100)}% ({Math.floor(remainingSec / 60)}m {remainingSec % 60}s)
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
        <WoodButton color={tab === 'equipped' ? 'blue' : 'yellow'} onClick={() => { playUiClickSFX(); setTab('equipped'); }}>
          🎣 Peralatan
        </WoodButton>
        <WoodButton color={tab === 'bait' ? 'blue' : 'yellow'} onClick={() => { playUiClickSFX(); setTab('bait'); }}>
          🪱 Stok Umpan
        </WoodButton>
        <WoodButton color={tab === 'potion' ? 'blue' : 'yellow'} onClick={() => { playUiClickSFX(); setTab('potion'); }}>
          🧪 Stok Potion
        </WoodButton>
      </div>

      {tab === 'equipped' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '12px' }}>
          {/* Rod Selection */}
          <div style={{ background: '#5C3A1E', padding: '12px', borderRadius: '12px', border: '2px solid #381E0B' }}>
            <h4 className="text-cartoon" style={{ margin: '0 0 8px 0' }}>🎣 Joran Terpasang</h4>
            {RODS.filter(r => player?.ownedEquipment?.includes(r.id)).map(r => {
              const isEquipped = player?.equippedRod === r.id;
              return (
                <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '6px 0', padding: '6px', background: isEquipped ? '#8B5A2B' : 'transparent', borderRadius: '8px' }}>
                  <span>{r.name}</span>
                  {isEquipped ? (
                    <span style={{ color: '#22C55E', fontWeight: 800, fontSize: '0.85rem' }}>Terpasang ✓</span>
                  ) : (
                    <WoodButton color="yellow" onClick={() => { playUiClickSFX(); equipItem('rod', r.id); }} style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                      Pasang
                    </WoodButton>
                  )}
                </div>
              );
            })}
          </div>

          {/* Reel Selection */}
          <div style={{ background: '#5C3A1E', padding: '12px', borderRadius: '12px', border: '2px solid #381E0B' }}>
            <h4 className="text-cartoon" style={{ margin: '0 0 8px 0' }}>⚙️ Reel Terpasang</h4>
            {REELS.filter(r => player?.ownedEquipment?.includes(r.id)).map(r => {
              const isEquipped = player?.equippedReel === r.id;
              return (
                <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '6px 0', padding: '6px', background: isEquipped ? '#8B5A2B' : 'transparent', borderRadius: '8px' }}>
                  <span>{r.name}</span>
                  {isEquipped ? (
                    <span style={{ color: '#22C55E', fontWeight: 800, fontSize: '0.85rem' }}>Terpasang ✓</span>
                  ) : (
                    <WoodButton color="yellow" onClick={() => { playUiClickSFX(); equipItem('reel', r.id); }} style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                      Pasang
                    </WoodButton>
                  )}
                </div>
              );
            })}
          </div>

          {/* Line Selection */}
          <div style={{ background: '#5C3A1E', padding: '12px', borderRadius: '12px', border: '2px solid #381E0B' }}>
            <h4 className="text-cartoon" style={{ margin: '0 0 8px 0' }}>🧵 Senar Terpasang</h4>
            {LINES.filter(l => player?.ownedEquipment?.includes(l.id)).map(l => {
              const isEquipped = player?.equippedLine === l.id;
              return (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '6px 0', padding: '6px', background: isEquipped ? '#8B5A2B' : 'transparent', borderRadius: '8px' }}>
                  <span>{l.name}</span>
                  {isEquipped ? (
                    <span style={{ color: '#22C55E', fontWeight: 800, fontSize: '0.85rem' }}>Terpasang ✓</span>
                  ) : (
                    <WoodButton color="yellow" onClick={() => { playUiClickSFX(); equipItem('line', l.id); }} style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                      Pasang
                    </WoodButton>
                  )}
                </div>
              );
            })}
          </div>

          {/* Hook Selection */}
          <div style={{ background: '#5C3A1E', padding: '12px', borderRadius: '12px', border: '2px solid #381E0B' }}>
            <h4 className="text-cartoon" style={{ margin: '0 0 8px 0' }}>🪝 Kail Terpasang</h4>
            {HOOKS.filter(h => player?.ownedEquipment?.includes(h.id)).map(h => {
              const isEquipped = player?.equippedHook === h.id;
              return (
                <div key={h.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '6px 0', padding: '6px', background: isEquipped ? '#8B5A2B' : 'transparent', borderRadius: '8px' }}>
                  <span>{h.name}</span>
                  {isEquipped ? (
                    <span style={{ color: '#22C55E', fontWeight: 800, fontSize: '0.85rem' }}>Terpasang ✓</span>
                  ) : (
                    <WoodButton color="yellow" onClick={() => { playUiClickSFX(); equipItem('hook', h.id); }} style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                      Pasang
                    </WoodButton>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bobber Selection */}
          <div style={{ background: '#5C3A1E', padding: '12px', borderRadius: '12px', border: '2px solid #381E0B' }}>
            <h4 className="text-cartoon" style={{ margin: '0 0 8px 0' }}>🎈 Pelampung Terpasang</h4>
            {BOBBERS.filter(b => player?.ownedEquipment?.includes(b.id)).map(b => {
              const isEquipped = player?.equippedBobber === b.id;
              return (
                <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '6px 0', padding: '6px', background: isEquipped ? '#8B5A2B' : 'transparent', borderRadius: '8px' }}>
                  <span>{b.name}</span>
                  {isEquipped ? (
                    <span style={{ color: '#22C55E', fontWeight: 800, fontSize: '0.85rem' }}>Terpasang ✓</span>
                  ) : (
                    <WoodButton color="yellow" onClick={() => { playUiClickSFX(); equipItem('bobber', b.id); }} style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                      Pasang
                    </WoodButton>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'bait' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '12px' }}>
          {BAITS.map(b => {
            const count = player?.baitInventory?.[b.id] || 0;
            const isSelected = player?.selectedBait === b.id;
            return (
              <div key={b.id} style={{ background: '#5C3A1E', padding: '12px', borderRadius: '12px', border: '2px solid #381E0B' }}>
                <h4 className="text-cartoon" style={{ margin: '0 0 4px 0' }}>{b.name}</h4>
                <div style={{ fontSize: '0.9rem', color: '#FFE600', marginBottom: '8px' }}>Jumlah Stok: {count}</div>
                {isSelected ? (
                  <WoodButton color="green" disabled style={{ width: '100%' }}>Umpan Aktif ✓</WoodButton>
                ) : (
                  <WoodButton 
                    color="yellow" 
                    disabled={count <= 0}
                    onClick={() => { playUiClickSFX(); selectBait(b.id); }}
                    style={{ width: '100%' }}
                  >
                    Pilih Umpan
                  </WoodButton>
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === 'potion' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '12px' }}>
          {POTIONS.map(p => {
            const count = player?.potionInventory?.[p.id] || 0;
            if (count <= 0) return null;
            return (
              <div key={p.id} style={{ background: '#5C3A1E', padding: '12px', borderRadius: '12px', border: '2px solid #381E0B' }}>
                <h4 className="text-cartoon" style={{ margin: '0 0 4px 0' }}>{p.name}</h4>
                <div style={{ fontSize: '0.85rem', color: '#FFF4D6', marginBottom: '8px' }}>
                  Stok: {count} | Durasi: {p.durationSec / 60}m
                </div>
                <WoodButton 
                  color="green" 
                  onClick={() => { playUiClickSFX(); usePotion(p.id); }}
                  style={{ width: '100%' }}
                >
                  Gunakan Potion
                </WoodButton>
              </div>
            );
          })}
          {Object.values(player?.potionInventory || {}).every(c => c === 0) && (
            <p style={{ color: '#D9A566', textAlign: 'center', gridColumn: '1/-1' }}>
              Tidak ada potion di dalam tas. Beli potion di Toko!
            </p>
          )}
        </div>
      )}
    </WoodPanel>
  );
}

export function QuickBagModal({ player, selectBait, usePotion, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="dockside-panel" 
        style={{ width: '380px', maxWidth: '90vw' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="dockside-panel-header">
          <h3 className="text-cartoon" style={{ margin: 0, fontSize: '1.2rem' }}>🎒 Tas Cepat Memancing</h3>
          <button className="dockside-btn dockside-btn-red" style={{ padding: '2px 8px' }} onClick={onClose}>✕</button>
        </div>

        <h4 className="text-cartoon" style={{ margin: '8px 0 4px 0', fontSize: '1rem' }}>🪱 Pilih Umpan:</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '14px' }}>
          {BAITS.map(b => {
            const count = player?.baitInventory?.[b.id] || 0;
            const isSelected = player?.selectedBait === b.id;
            return (
              <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#5C3A1E', padding: '6px 10px', borderRadius: '8px' }}>
                <span style={{ fontSize: '0.9rem' }}>{b.name} ({count})</span>
                {isSelected ? (
                  <span style={{ color: '#22C55E', fontWeight: 800, fontSize: '0.8rem' }}>Aktif ✓</span>
                ) : (
                  <WoodButton color="yellow" disabled={count <= 0} onClick={() => { playUiClickSFX(); selectBait(b.id); }} style={{ padding: '2px 8px', fontSize: '0.8rem' }}>
                    Pakai
                  </WoodButton>
                )}
              </div>
            );
          })}
        </div>

        <h4 className="text-cartoon" style={{ margin: '8px 0 4px 0', fontSize: '1rem' }}>🧪 Pakai Potion Cepat:</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '150px', overflowY: 'auto' }}>
          {POTIONS.filter(p => (player?.potionInventory?.[p.id] || 0) > 0).map(p => (
            <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#5C3A1E', padding: '6px 10px', borderRadius: '8px' }}>
              <span style={{ fontSize: '0.85rem' }}>{p.name}</span>
              <WoodButton color="green" onClick={() => { playUiClickSFX(); usePotion(p.id); }} style={{ padding: '2px 8px', fontSize: '0.8rem' }}>
                Minum
              </WoodButton>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
