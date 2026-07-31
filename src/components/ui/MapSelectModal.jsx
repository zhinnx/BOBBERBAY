import React from 'react';
import { WoodPanel, WoodButton } from './WoodPanel';
import { MAPS } from '../../data/maps';
import { QUESTS } from '../../data/quests';
import { playUiClickSFX } from '../../audio/soundEngine';

export function MapSelectModal({ player, selectMap, onStartFishing, onClose }) {
  const completedQuests = player?.completedQuests || [];

  return (
    <WoodPanel title="🗺️ Pilih Lokasi Memancing" onClose={onClose} width="680px">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '14px' }}>
        {MAPS.map(mapItem => {
          const questObj = QUESTS.find(q => q.id === mapItem.reqQuestId);
          const isUnlocked = mapItem.unlockedByDefault || (questObj && completedQuests.includes(questObj.id));
          const isSelected = player?.currentMap === mapItem.id;

          return (
            <div 
              key={mapItem.id} 
              style={{ 
                background: isSelected ? '#72451F' : '#5C3A1E', 
                padding: '14px', 
                borderRadius: '12px', 
                border: isSelected ? '3px solid #FFC93C' : '2px solid #381E0B',
                position: 'relative'
              }}
            >
              <h3 className="text-cartoon" style={{ margin: '0 0 2px 0' }}>{mapItem.name}</h3>
              <div style={{ fontSize: '0.8rem', color: '#FFE600', marginBottom: '8px' }}>{mapItem.subtitle}</div>
              <p style={{ fontSize: '0.85rem', color: '#FFF4D6', margin: '6px 0 12px 0' }}>{mapItem.description}</p>

              {!isUnlocked && questObj && (
                <div style={{ background: '#381E0B', padding: '8px', borderRadius: '8px', fontSize: '0.8rem', color: '#EF4444', marginBottom: '12px' }}>
                  🔒 Syarat Buka: {questObj.description}
                </div>
              )}

              {isUnlocked ? (
                <div style={{ display: 'flex', gap: '8px' }}>
                  {isSelected ? (
                    <WoodButton color="green" onClick={() => { playUiClickSFX(); onStartFishing(); }} style={{ width: '100%' }}>
                      Mulai Memancing
                    </WoodButton>
                  ) : (
                    <WoodButton color="yellow" onClick={() => { playUiClickSFX(); selectMap(mapItem.id); }} style={{ width: '100%' }}>
                      Pilih Peta Ini
                    </WoodButton>
                  )}
                </div>
              ) : (
                <WoodButton color="yellow" disabled style={{ width: '100%' }}>
                  Terkunci
                </WoodButton>
              )}
            </div>
          );
        })}
      </div>
    </WoodPanel>
  );
}
