import React, { useState } from 'react';
import { useGameState } from './hooks/useGameState';
import { Lobby } from './components/ui/Lobby';
import { ShopModal } from './components/ui/ShopModal';
import { BagModal, QuickBagModal } from './components/ui/BagModal';
import { AquariumModal } from './components/ui/AquariumModal';
import { AuctionModal } from './components/ui/AuctionModal';
import { CodexModal } from './components/ui/CodexModal';
import { MapSelectModal } from './components/ui/MapSelectModal';
import { SettingsModal } from './components/ui/SettingsModal';
import { CatchRevealModal } from './components/ui/CatchRevealModal';
import { PhotoModeOverlay } from './components/ui/PhotoModeOverlay';
import { FishingHUD } from './components/ui/FishingHUD';
import { FishingScene3D } from './components/3d/FishingScene3D';
import './styles/dockside.css';

export default function App() {
  const gameState = useGameState();
  const [fppProps, setFppProps] = useState({});

  if (gameState.loading || !gameState.player) {
    return (
      <div style={{ display: 'flex', width: '100vw', height: '100vh', background: '#1a1a24', justifyContent: 'center', alignItems: 'center' }}>
        <h2 className="text-cartoon text-gold" style={{ fontSize: '2rem' }}>
          🌊 Memuat Bobber Bay...
        </h2>
      </div>
    );
  }

  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', position: 'relative' }}>
      
      {/* Lobby Screen */}
      {gameState.activeScreen === 'lobby' && (
        <Lobby
          player={gameState.player}
          aquarium={gameState.aquarium}
          onOpenModal={(modal) => gameState.setActiveScreenModal(modal)}
          onStartPlay={() => gameState.setActiveScreenModal('mapSelect')}
        />
      )}

      {/* 3D Fishing Mode Screen */}
      {gameState.activeScreen === 'fishing' && (
        <>
          <FishingScene3D {...fppProps} />
          
          <FishingHUD
            player={gameState.player}
            consumeBait={gameState.consumeBait}
            handleCatchFish={gameState.handleCatchFish}
            resetCombo={gameState.resetCombo}
            onOpenQuickBag={() => gameState.setActiveScreenModal('quickBag')}
            onOpenPhotoMode={() => gameState.setActiveScreen('photo')}
            onStopFishing={() => gameState.setActiveScreen('lobby')}
            set3dProps={setFppProps}
          />
        </>
      )}

      {/* Photo Mode Overlay */}
      {gameState.activeScreen === 'photo' && (
        <>
          <FishingScene3D {...fppProps} />
          <PhotoModeOverlay onClose={() => gameState.setActiveScreen('fishing')} />
        </>
      )}

      {/* Modals in Lobby */}
      {gameState.activeModal === 'shop' && (
        <ShopModal
          player={gameState.player}
          buyEquipment={gameState.buyEquipment}
          buyBait={gameState.buyBait}
          buyPotion={gameState.buyPotion}
          onClose={() => gameState.setActiveScreenModal(null)}
        />
      )}

      {gameState.activeModal === 'bag' && (
        <BagModal
          player={gameState.player}
          equipItem={gameState.equipItem}
          selectBait={gameState.selectBait}
          usePotion={gameState.usePotion}
          onClose={() => gameState.setActiveScreenModal(null)}
        />
      )}

      {gameState.activeModal === 'aquarium' && (
        <AquariumModal
          aquarium={gameState.aquarium}
          sellFishFromAquarium={gameState.sellFishFromAquarium}
          onClose={() => gameState.setActiveScreenModal(null)}
        />
      )}

      {gameState.activeModal === 'auction' && (
        <AuctionModal
          player={gameState.player}
          aquarium={gameState.aquarium}
          addCoins={gameState.addCoins}
          removeFishFromAquarium={gameState.sellFishFromAquarium}
          onClose={() => gameState.setActiveScreenModal(null)}
        />
      )}

      {gameState.activeModal === 'codex' && (
        <CodexModal
          codex={gameState.codex}
          onClose={() => gameState.setActiveScreenModal(null)}
        />
      )}

      {gameState.activeModal === 'mapSelect' && (
        <MapSelectModal
          player={gameState.player}
          selectMap={gameState.selectMap}
          onStartFishing={() => {
            gameState.setActiveScreenModal(null);
            gameState.setActiveScreen('fishing');
          }}
          onClose={() => gameState.setActiveScreenModal(null)}
        />
      )}

      {gameState.activeModal === 'settings' && (
        <SettingsModal
          player={gameState.player}
          setGraphicsPreset={gameState.setGraphicsPreset}
          onClose={() => gameState.setActiveScreenModal(null)}
        />
      )}

      {/* Modals during Fishing */}
      {gameState.activeModal === 'quickBag' && (
        <QuickBagModal
          player={gameState.player}
          selectBait={gameState.selectBait}
          usePotion={gameState.usePotion}
          onClose={() => gameState.setActiveScreenModal(null)}
        />
      )}

      {/* Catch Reveal Modal */}
      {gameState.catchRevealFish && (
        <CatchRevealModal
          fish={gameState.catchRevealFish}
          onClose={() => gameState.setCatchRevealFish(null)}
        />
      )}
    </div>
  );
}
