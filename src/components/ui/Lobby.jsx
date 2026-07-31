import React from 'react';
import { WoodButton } from './WoodPanel';
import { Aquarium3D } from '../3d/Aquarium3D';
import { playUiClickSFX } from '../../audio/soundEngine';

export function Lobby({ player, aquarium, onOpenModal, onStartPlay }) {
  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      {/* Live 3D Background Aquarium */}
      <Aquarium3D caughtFishes={aquarium} />

      {/* Lobby HUD Overlay */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 10, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '20px', pointerEvents: 'none' }}>
        
        {/* Top Header Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pointerEvents: 'auto' }}>
          {/* Logo / Title */}
          <div style={{ background: 'linear-gradient(180deg, #8B5A2B, #5C3A1E)', border: '3px solid #381E0B', borderRadius: '16px', padding: '8px 20px', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}>
            <h1 className="text-cartoon text-gold" style={{ margin: 0, fontSize: '1.8rem', letterSpacing: '1px' }}>
              BOBBER BAY
            </h1>
          </div>

          {/* Player Currency Header */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div style={{ background: 'linear-gradient(180deg, #3FA9F5, #1C75BC)', border: '3px solid #381E0B', borderRadius: '14px', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.4)' }}>
              <span style={{ fontSize: '1.4rem' }}>🐚</span>
              <span className="text-cartoon text-gold" style={{ fontSize: '1.3rem' }}>
                {player?.coins || 0}
              </span>
            </div>

            <WoodButton color="yellow" onClick={() => { playUiClickSFX(); onOpenModal('settings'); }} style={{ padding: '8px 12px' }}>
              ⚙️
            </WoodButton>
          </div>
        </div>

        {/* Active Buff / Combo Banner if present */}
        {player?.combo > 0 && (
          <div style={{ alignSelf: 'center', background: 'rgba(59, 130, 246, 0.9)', border: '2px solid #1D4ED8', borderRadius: '12px', padding: '6px 16px', color: '#FFF', fontWeight: 800 }}>
            🔥 Combo Aktif: x{player.combo} (+{player.combo * 2}% Chance Tier Tinggi)
          </div>
        )}

        {/* Bottom Navigation & Main Play Button */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px', pointerEvents: 'auto' }}>
          {/* Menu Buttons Grid */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <WoodButton color="yellow" onClick={() => { playUiClickSFX(); onOpenModal('shop'); }}>
              🛒 Toko
            </WoodButton>
            <WoodButton color="yellow" onClick={() => { playUiClickSFX(); onOpenModal('bag'); }}>
              🎒 Tas
            </WoodButton>
            <WoodButton color="yellow" onClick={() => { playUiClickSFX(); onOpenModal('aquarium'); }}>
              🐟 Akuarium ({aquarium.length})
            </WoodButton>
            <WoodButton color="yellow" onClick={() => { playUiClickSFX(); onOpenModal('auction'); }}>
              🏛️ Lelang
            </WoodButton>
            <WoodButton color="yellow" onClick={() => { playUiClickSFX(); onOpenModal('codex'); }}>
              📖 Buku Indeks
            </WoodButton>
          </div>

          {/* Prominent Play Button */}
          <div>
            <WoodButton 
              color="green" 
              onClick={() => { playUiClickSFX(); onStartPlay(); }}
              style={{ fontSize: '1.8rem', padding: '16px 36px', borderRadius: '20px' }}
            >
              🎣 MAIN
            </WoodButton>
          </div>
        </div>
      </div>
    </div>
  );
}
