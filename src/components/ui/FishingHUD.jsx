import React, { useState, useEffect, useRef } from 'react';
import { WoodButton } from './WoodPanel';
import { 
  playCastChargeSFX, 
  playWaterSplashSFX, 
  playBiteCueSFX, 
  playReelTapSFX, 
  playAmbientWindSFX, 
  playShipHornSFX 
} from '../../audio/soundEngine';
import { FISH_SPECIES } from '../../data/fishes';
import { RODS, REELS, LINES, HOOKS, BOBBERS, BAITS } from '../../data/equipment';

export function FishingHUD({ 
  player, 
  consumeBait, 
  handleCatchFish, 
  resetCombo, 
  onOpenQuickBag, 
  onOpenPhotoMode, 
  onStopFishing,
  // Props passed down to FishingScene3D
  set3dProps
}) {
  const [fishingState, setFishingState] = useState('idle'); // 'idle', 'charging', 'waiting', 'hook_cue', 'reeling', 'caught'
  const [chargeLevel, setChargeLevel] = useState(1);
  const [castSpot, setCastSpot] = useState([0, -0.4, -6]);
  const [reelProgress, setReelProgress] = useState(0); // 0 to 100
  const [tension, setTension] = useState(0); // line tension meter
  const [targetFish, setTargetFish] = useState(null);
  const [hookTimer, setHookTimer] = useState(null);

  // Events
  const [isBirdLanded, setIsBirdLanded] = useState(false);
  const [isShipPassing, setIsShipPassing] = useState(false);
  const [shipBuffActive, setShipBuffActive] = useState(false);

  const chargeIntervalRef = useRef();

  // Synchronize state props with 3D Scene
  useEffect(() => {
    set3dProps({
      mapId: player?.currentMap || 'teluk_karang',
      fishingState,
      chargeLevel,
      bobberPos: castSpot,
      equippedRodId: player?.equippedRod,
      equippedReelId: player?.equippedReel,
      equippedBobberId: player?.equippedBobber,
      hookedFish: targetFish,
      isBirdLanded,
      isShipPassing,
      onScareBird: () => setIsBirdLanded(false),
      onSelectCastSpot: (spot) => setCastSpot(spot)
    });
  }, [fishingState, chargeLevel, castSpot, player, targetFish, isBirdLanded, isShipPassing, set3dProps]);

  // Precise Wind Ambient Interval (strictly 110 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      playAmbientWindSFX();
    }, 110000);
    return () => clearInterval(interval);
  }, []);

  // Ambient Random Event Trigger (Birds / Distant Ships)
  useEffect(() => {
    const eventInterval = setInterval(() => {
      const rand = Math.random();
      if (rand < 0.2 && !isBirdLanded) {
        // Bird lands on boat -> NERF bite rate
        setIsBirdLanded(true);
      } else if (rand > 0.8 && !isShipPassing) {
        // Distant Ship passes -> Horn SFX + Strength Buff (+15% for 60s)
        setIsShipPassing(true);
        playShipHornSFX();
        setShipBuffActive(true);
        setTimeout(() => setIsShipPassing(false), 20000);
        setTimeout(() => setShipBuffActive(false), 60000);
      }
    }, 45000);

    return () => clearInterval(eventInterval);
  }, [isBirdLanded, isShipPassing]);

  // Charge Cast Press & Hold Handler
  const handleStartCharge = () => {
    if (fishingState !== 'idle') return;
    setFishingState('charging');
    setChargeLevel(1);

    chargeIntervalRef.current = setInterval(() => {
      setChargeLevel(prev => {
        const next = prev >= 5 ? 1 : prev + 1;
        playCastChargeSFX(next);
        return next;
      });
    }, 300);
  };

  const handleReleaseCharge = async () => {
    if (fishingState !== 'charging') return;
    clearInterval(chargeIntervalRef.current);

    // Consume bait
    const selectedBait = player?.selectedBait || 'bait_worm';
    const hasBait = await consumeBait(selectedBait);
    if (!hasBait) {
      alert('Stok umpan habis! Buka Tas Cepat untuk memilih umpan lain.');
      setFishingState('idle');
      return;
    }

    playWaterSplashSFX();
    setFishingState('waiting');

    // Pick target fish species matching current map & bait
    const mapSpecies = FISH_SPECIES.filter(s => s.mapId === player.currentMap);
    const baitObj = BAITS.find(b => b.id === selectedBait);

    // Calculate High Tier Chance Modifiers
    let highTierBonus = 0;
    const equippedHook = HOOKS.find(h => h.id === player.equippedHook);
    if (equippedHook) highTierBonus += equippedHook.highTierChance;

    // Active Potions
    const activeLucky = player.activePotions?.find(p => p.type === 'lucky');
    if (activeLucky) highTierBonus += activeLucky.bonus;

    // Perfect Zone bonus near x4.5 charge
    if (chargeLevel >= 4) highTierBonus += 0.10;

    // Combo Bonus
    highTierBonus += (player.combo || 0) * 0.02;

    // Nerf if Bird landed
    if (isBirdLanded) highTierBonus -= 0.20;

    // Pick fish with modified weights
    let selectedFishSpecies = mapSpecies[0];
    if (Math.random() < 0.2 + highTierBonus) {
      // Pick higher tier fish
      const higherTierList = mapSpecies.filter(s => s.tier !== 'COMMON');
      if (higherTierList.length > 0) {
        selectedFishSpecies = higherTierList[Math.floor(Math.random() * higherTierList.length)];
      }
    } else {
      selectedFishSpecies = mapSpecies[Math.floor(Math.random() * mapSpecies.length)];
    }

    setTargetFish(selectedFishSpecies);

    // Bite Delay (2 - 5 seconds)
    const biteDelay = 2000 + Math.random() * 3000;
    setTimeout(() => {
      triggerBiteCue();
    }, biteDelay);
  };

  // Trigger Bite Cue Exclamation
  const triggerBiteCue = () => {
    setFishingState('hook_cue');
    playBiteCueSFX();

    // Bobber Sensitivity reaction window calculation
    const equippedBobber = BOBBERS.find(b => b.id === player.equippedBobber);
    const baseWindowMs = 1400;
    const bonusWindow = baseWindowMs * (equippedBobber ? equippedBobber.reactionBonus : 0);
    const totalWindowMs = baseWindowMs + bonusWindow;

    // Timer to catch hook or miss
    const timer = setTimeout(() => {
      // Missed hook!
      setFishingState('idle');
      resetCombo();
    }, totalWindowMs);

    setHookTimer(timer);
  };

  // Tap Hook Button
  const handleHookTap = () => {
    if (fishingState !== 'hook_cue') return;
    if (hookTimer) clearTimeout(hookTimer);

    // Hook success -> Start Tap Battle Reel-in
    setFishingState('reeling');
    setReelProgress(10);
    setTension(0);
  };

  // Tap Battle Reel Button Tap
  const handleReelTap = async () => {
    if (fishingState !== 'reeling' || !targetFish) return;
    playReelTapSFX();

    // Reel Speed attribute
    const equippedReel = REELS.find(r => r.id === player.equippedReel);
    const reelSpeed = equippedReel ? equippedReel.speed : 10;
    let boost = 5 + reelSpeed * 0.25;

    // Strength Potion or Distant Ship Buff
    const activeStrength = player.activePotions?.find(p => p.type === 'strength');
    if (activeStrength) boost *= (1 + activeStrength.bonus);
    if (shipBuffActive) boost *= 1.15;

    const newProgress = Math.min(100, reelProgress + boost);
    const newTension = Math.min(100, tension + 8);

    setReelProgress(newProgress);
    setTension(newTension);

    // Check if line breaks due to spamming without rhythm at max progress
    if (newTension > 90 && Math.random() < 0.15) {
      // Line snapped!
      alert('Senar putus! Ikan berhasil meloloskan diri!');
      setFishingState('idle');
      resetCombo();
      return;
    }

    // Check if progress reached 100% -> Victory Catch!
    if (newProgress >= 100) {
      setFishingState('caught');

      // Calculate size & weight
      const sizeCm = targetFish.minSizeCm + Math.random() * (targetFish.maxSizeCm - targetFish.minSizeCm);
      const weightKg = targetFish.minWeightKg + Math.random() * (targetFish.maxWeightKg - targetFish.minWeightKg);
      const baseVal = Math.round(targetFish.baseValue * (0.9 + Math.random() * 0.2));

      await handleCatchFish(targetFish, sizeCm, weightKg, baseVal);

      setTimeout(() => {
        setFishingState('idle');
      }, 1500);
    }
  };

  // Reeling Decay Effect (Fish fights back)
  useEffect(() => {
    if (fishingState !== 'reeling' || !targetFish) return;

    const decayInterval = setInterval(() => {
      // High tier fishes decay faster & fight back harder
      const tierDecayMap = {
        COMMON: 2, UNCOMMON: 3, BEST: 4, RARE: 6, EPIC: 8, LEGEND: 10, MYTHOS: 12, SECRET: 15
      };
      const decay = tierDecayMap[targetFish.tier] || 3;

      setReelProgress(prev => Math.max(0, prev - decay));
      setTension(prev => Math.max(0, prev - 5));
    }, 300);

    return () => clearInterval(decayInterval);
  }, [fishingState, targetFish]);

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 10, pointerEvents: 'none' }}>
      
      {/* Top Header Bar during Fishing */}
      <div style={{ position: 'absolute', top: '16px', left: '20px', right: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', pointerEvents: 'auto' }}>
        
        {/* Quick Bag & Stop Fishing */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <WoodButton color="yellow" onClick={onOpenQuickBag}>
            🎒 Tas Cepat
          </WoodButton>
          <WoodButton color="yellow" onClick={onOpenPhotoMode}>
            📷 Foto
          </WoodButton>
        </div>

        {/* Nerf / Buff Status Badges */}
        <div style={{ display: 'flex', gap: '10px' }}>
          {isBirdLanded && (
            <div style={{ background: '#DC2626', color: '#FFF', padding: '6px 12px', borderRadius: '10px', fontWeight: 800, fontSize: '0.85rem' }}>
              🐦 Burung Bertengger! (Bite Rate -20%) — Tap burung di layar untuk usir!
            </div>
          )}
          {shipBuffActive && (
            <div style={{ background: '#16A34A', color: '#FFF', padding: '6px 12px', borderRadius: '10px', fontWeight: 800, fontSize: '0.85rem' }}>
              🚢 Klakson Kapal! (+15% Strength Buff)
            </div>
          )}
        </div>

        <WoodButton color="red" onClick={onStopFishing}>
          🚪 Hentikan Memancing
        </WoodButton>
      </div>

      {/* Charge Cast Gauge UI */}
      {fishingState === 'charging' && (
        <div style={{ position: 'absolute', bottom: '120px', left: '50%', transform: 'translateX(-50%)', textAlign: 'center', pointerEvents: 'auto' }}>
          <div className="text-cartoon text-gold" style={{ fontSize: '1.5rem', marginBottom: '6px' }}>
            CHARGE CAST x{chargeLevel} {chargeLevel >= 4 ? '⚡ ZONA SEMPURNA!' : ''}
          </div>
          <div className="charge-meter-container">
            <div 
              className="charge-meter-fill"
              style={{ 
                width: `${(chargeLevel / 5) * 100}%`,
                background: chargeLevel === 5 ? '#DC2626' : chargeLevel >= 4 ? '#F97316' : chargeLevel >= 3 ? '#EAB308' : '#22C55E'
              }}
            />
          </div>
        </div>
      )}

      {/* Bite Cue Exclamation Alert Icon */}
      {fishingState === 'hook_cue' && (
        <div 
          className="touch-bypass"
          onClick={handleHookTap}
          style={{ 
            position: 'absolute', 
            top: '40%', 
            left: '50%', 
            transform: 'translate(-50%, -50%)', 
            textAlign: 'center', 
            cursor: 'pointer',
            pointerEvents: 'auto',
            animation: 'bounce 0.2s infinite alternate'
          }}
        >
          <div style={{ fontSize: '4rem', filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.8))' }}>
            ❗
          </div>
          <WoodButton color="green" style={{ fontSize: '1.6rem', padding: '12px 32px' }}>
            🪝 HOOK SEKARANG!
          </WoodButton>
        </div>
      )}

      {/* Tap Battle Reel-in Meter UI */}
      {fishingState === 'reeling' && (
        <div style={{ position: 'absolute', bottom: '100px', left: '50%', transform: 'translateX(-50%)', textAlign: 'center', pointerEvents: 'auto' }}>
          <div className="text-cartoon text-gold" style={{ fontSize: '1.3rem', marginBottom: '6px' }}>
            🎣 TAP REEL BERULANG UNTUK MENARIK!
          </div>

          <div className="reel-meter-container" style={{ margin: '0 auto 12px auto' }}>
            <div className="reel-meter-rope" style={{ width: `${reelProgress}%` }} />
          </div>

          {/* Tension Warning Indicator */}
          {tension > 75 && (
            <div style={{ color: '#EF4444', fontWeight: 900, marginBottom: '8px', textShadow: '0 2px 4px #000' }}>
              ⚠️ TEGANGAN SENAR TINGGI! ATUR RITME TAP!
            </div>
          )}

          <button 
            className="dockside-btn dockside-btn-blue touch-bypass"
            onClick={handleReelTap}
            style={{ fontSize: '1.8rem', padding: '16px 48px', width: '280px' }}
          >
            ⚙️ REEL!
          </button>
        </div>
      )}

      {/* Action Controls when Idle */}
      {fishingState === 'idle' && (
        <div style={{ position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)', pointerEvents: 'auto' }}>
          <button 
            className="dockside-btn touch-hold-bypass"
            onMouseDown={handleStartCharge}
            onMouseUp={handleReleaseCharge}
            onTouchStart={handleStartCharge}
            onTouchEnd={handleReleaseCharge}
            style={{ fontSize: '1.6rem', padding: '16px 40px' }}
          >
            🎣 TAHAN LEMPAR
          </button>
        </div>
      )}
    </div>
  );
}
