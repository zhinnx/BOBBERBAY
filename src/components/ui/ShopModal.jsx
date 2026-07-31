import React, { useState } from 'react';
import { WoodPanel, WoodButton } from './WoodPanel';
import { RODS, REELS, LINES, HOOKS, BAITS, BOBBERS } from '../../data/equipment';
import { POTIONS } from '../../data/potions';
import { playUiClickSFX } from '../../audio/soundEngine';

export function ShopModal({ player, buyEquipment, buyBait, buyPotion, onClose }) {
  const [tab, setTab] = useState('rod'); // 'rod', 'reel', 'line', 'hook', 'bait', 'bobber', 'potion'

  const handleTabChange = (t) => {
    playUiClickSFX();
    setTab(t);
  };

  return (
    <WoodPanel title="🛒 Toko Dermaga Bobber Bay" onClose={onClose} width="700px">
      {/* Category Tabs */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
        {[
          { id: 'rod', label: '🎣 Joran' },
          { id: 'reel', label: '⚙️ Reel' },
          { id: 'line', label: '🧵 Senar' },
          { id: 'hook', label: '🪝 Kail' },
          { id: 'bait', label: '🪱 Umpan' },
          { id: 'bobber', label: '🎈 Pelampung' },
          { id: 'potion', label: '🧪 Potion' }
        ].map(t => (
          <WoodButton 
            key={t.id} 
            color={tab === t.id ? 'blue' : 'yellow'} 
            onClick={() => handleTabChange(t.id)}
            style={{ padding: '6px 12px', fontSize: '0.95rem' }}
          >
            {t.label}
          </WoodButton>
        ))}
      </div>

      {/* Item List Display */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
        {tab === 'rod' && RODS.map(rod => {
          const isOwned = player?.ownedEquipment?.includes(rod.id);
          return (
            <div key={rod.id} style={{ background: '#5C3A1E', padding: '12px', borderRadius: '12px', border: '2px solid #381E0B' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 className="text-cartoon" style={{ margin: 0 }}>{rod.name}</h3>
                <span style={{ color: '#FFE600', fontWeight: 800 }}>{rod.price === 0 ? 'Gratis' : `🐚 ${rod.price}`}</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#FFF4D6', margin: '6px 0' }}>{rod.description}</p>
              <div style={{ fontSize: '0.8rem', color: '#D9A566' }}>
                <div>Kekuatan: +{rod.power}</div>
                <div>Jarak Lempar: +{rod.castDistance}</div>
                <div>Stabilitas: +{rod.stability}</div>
              </div>
              <div style={{ marginTop: '10px' }}>
                {isOwned ? (
                  <WoodButton color="green" disabled style={{ width: '100%' }}>Dimiliki</WoodButton>
                ) : (
                  <WoodButton 
                    color="yellow" 
                    disabled={player?.coins < rod.price}
                    onClick={() => { playUiClickSFX(); buyEquipment(rod); }}
                    style={{ width: '100%' }}
                  >
                    Beli 🐚 {rod.price}
                  </WoodButton>
                )}
              </div>
            </div>
          );
        })}

        {tab === 'reel' && REELS.map(reel => {
          const isOwned = player?.ownedEquipment?.includes(reel.id);
          return (
            <div key={reel.id} style={{ background: '#5C3A1E', padding: '12px', borderRadius: '12px', border: '2px solid #381E0B' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 className="text-cartoon" style={{ margin: 0 }}>{reel.name}</h3>
                <span style={{ color: '#FFE600', fontWeight: 800 }}>{reel.price === 0 ? 'Gratis' : `🐚 ${reel.price}`}</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#FFF4D6', margin: '6px 0' }}>{reel.description}</p>
              <div style={{ fontSize: '0.8rem', color: '#D9A566' }}>
                <div>Kecepatan: +{reel.speed}</div>
                <div>Kontrol: +{reel.control}</div>
                <div>Daya Tahan: +{reel.durability}</div>
              </div>
              <div style={{ marginTop: '10px' }}>
                {isOwned ? (
                  <WoodButton color="green" disabled style={{ width: '100%' }}>Dimiliki</WoodButton>
                ) : (
                  <WoodButton 
                    color="yellow" 
                    disabled={player?.coins < reel.price}
                    onClick={() => { playUiClickSFX(); buyEquipment(reel); }}
                    style={{ width: '100%' }}
                  >
                    Beli 🐚 {reel.price}
                  </WoodButton>
                )}
              </div>
            </div>
          );
        })}

        {tab === 'line' && LINES.map(line => {
          const isOwned = player?.ownedEquipment?.includes(line.id);
          return (
            <div key={line.id} style={{ background: '#5C3A1E', padding: '12px', borderRadius: '12px', border: '2px solid #381E0B' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 className="text-cartoon" style={{ margin: 0 }}>{line.name}</h3>
                <span style={{ color: '#FFE600', fontWeight: 800 }}>🐚 {line.price}</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#FFF4D6', margin: '6px 0' }}>{line.description}</p>
              <div style={{ fontSize: '0.8rem', color: '#D9A566' }}>
                <div>Ketebalan: {line.thickness}</div>
                <div>Kekuatan Tarik: +{line.pullStrength}</div>
                <div>Kelenturan: +{line.flexibility}</div>
              </div>
              <div style={{ marginTop: '10px' }}>
                {isOwned ? (
                  <WoodButton color="green" disabled style={{ width: '100%' }}>Dimiliki</WoodButton>
                ) : (
                  <WoodButton 
                    color="yellow" 
                    disabled={player?.coins < line.price}
                    onClick={() => { playUiClickSFX(); buyEquipment(line); }}
                    style={{ width: '100%' }}
                  >
                    Beli 🐚 {line.price}
                  </WoodButton>
                )}
              </div>
            </div>
          );
        })}

        {tab === 'hook' && HOOKS.map(hook => {
          const isOwned = player?.ownedEquipment?.includes(hook.id);
          return (
            <div key={hook.id} style={{ background: '#5C3A1E', padding: '12px', borderRadius: '12px', border: '2px solid #381E0B' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 className="text-cartoon" style={{ margin: 0 }}>{hook.name}</h3>
                <span style={{ color: '#FFE600', fontWeight: 800 }}>{hook.price === 0 ? 'Gratis' : `🐚 ${hook.price}`}</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#FFF4D6', margin: '6px 0' }}>{hook.description}</p>
              <div style={{ fontSize: '0.8rem', color: '#D9A566' }}>
                <div>Chance Tier Tinggi: +{Math.round(hook.highTierChance * 100)}%</div>
                <div>Chance Ukuran Besar: +{Math.round(hook.bigSizeChance * 100)}%</div>
              </div>
              <div style={{ marginTop: '10px' }}>
                {isOwned ? (
                  <WoodButton color="green" disabled style={{ width: '100%' }}>Dimiliki</WoodButton>
                ) : (
                  <WoodButton 
                    color="yellow" 
                    disabled={player?.coins < hook.price}
                    onClick={() => { playUiClickSFX(); buyEquipment(hook); }}
                    style={{ width: '100%' }}
                  >
                    Beli 🐚 {hook.price}
                  </WoodButton>
                )}
              </div>
            </div>
          );
        })}

        {tab === 'bait' && BAITS.map(bait => {
          const count = player?.baitInventory?.[bait.id] || 0;
          return (
            <div key={bait.id} style={{ background: '#5C3A1E', padding: '12px', borderRadius: '12px', border: '2px solid #381E0B' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 className="text-cartoon" style={{ margin: 0 }}>{bait.name}</h3>
                <span style={{ color: '#FFE600', fontWeight: 800 }}>🐚 {bait.price}/unit</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#FFF4D6', margin: '6px 0' }}>{bait.description}</p>
              <div style={{ fontSize: '0.8rem', color: '#38BDF8', marginBottom: '8px' }}>
                Stok Dimiliki: {count}
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <WoodButton 
                  color="yellow" 
                  disabled={player?.coins < bait.price * 5}
                  onClick={() => { playUiClickSFX(); buyBait(bait.id, 5); }}
                  style={{ width: '100%', fontSize: '0.9rem' }}
                >
                  Beli x5 (🐚 {bait.price * 5})
                </WoodButton>
              </div>
            </div>
          );
        })}

        {tab === 'bobber' && BOBBERS.map(bobber => {
          const isOwned = player?.ownedEquipment?.includes(bobber.id);
          return (
            <div key={bobber.id} style={{ background: '#5C3A1E', padding: '12px', borderRadius: '12px', border: '2px solid #381E0B' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 className="text-cartoon" style={{ margin: 0 }}>{bobber.name}</h3>
                <span style={{ color: '#FFE600', fontWeight: 800 }}>{bobber.price === 0 ? 'Gratis' : `🐚 ${bobber.price}`}</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#FFF4D6', margin: '6px 0' }}>{bobber.description}</p>
              <div style={{ fontSize: '0.8rem', color: '#D9A566' }}>
                <div>Sensitivitas Gigitan: +{Math.round(bobber.reactionBonus * 100)}%</div>
              </div>
              <div style={{ marginTop: '10px' }}>
                {isOwned ? (
                  <WoodButton color="green" disabled style={{ width: '100%' }}>Dimiliki</WoodButton>
                ) : (
                  <WoodButton 
                    color="yellow" 
                    disabled={player?.coins < bobber.price}
                    onClick={() => { playUiClickSFX(); buyEquipment(bobber); }}
                    style={{ width: '100%' }}
                  >
                    Beli 🐚 {bobber.price}
                  </WoodButton>
                )}
              </div>
            </div>
          );
        })}

        {tab === 'potion' && POTIONS.map(pot => {
          const count = player?.potionInventory?.[pot.id] || 0;
          return (
            <div key={pot.id} style={{ background: '#5C3A1E', padding: '12px', borderRadius: '12px', border: '2px solid #381E0B' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 className="text-cartoon" style={{ margin: 0, fontSize: '1rem' }}>{pot.name}</h3>
                <span style={{ color: '#FFE600', fontWeight: 800 }}>🐚 {pot.price}</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#FFF4D6', margin: '6px 0' }}>
                {pot.type === 'lucky' ? `Bonus +${Math.round(pot.bonus * 100)}% Chance Tier Tinggi` : `Bonus +${Math.round(pot.bonus * 100)}% Strength Tarikan`}
              </p>
              <div style={{ fontSize: '0.8rem', color: '#38BDF8', marginBottom: '8px' }}>
                Durasi: {pot.durationSec / 60} menit | Stok Dimiliki: {count}
              </div>
              <WoodButton 
                color="yellow" 
                disabled={player?.coins < pot.price}
                onClick={() => { playUiClickSFX(); buyPotion(pot.id); }}
                style={{ width: '100%', fontSize: '0.9rem' }}
              >
                Beli 🐚 {pot.price}
              </WoodButton>
            </div>
          );
        })}
      </div>
    </WoodPanel>
  );
}
