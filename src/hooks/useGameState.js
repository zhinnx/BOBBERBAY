import { useState, useEffect, useCallback } from 'react';
import { 
  getPlayerData, 
  savePlayerData, 
  getAquariumFishes, 
  addFishToAquarium, 
  removeFishFromAquarium,
  getCodexSpecies,
  addSpeciesToCodex
} from '../db/db';
import { FISH_SPECIES } from '../data/fishes';
import { RODS, REELS, LINES, HOOKS, BAITS, BOBBERS } from '../data/equipment';
import { POTIONS } from '../data/potions';
import { QUESTS } from '../data/quests';

export function useGameState() {
  const [player, setPlayer] = useState(null);
  const [aquarium, setAquarium] = useState([]);
  const [codex, setCodex] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeScreen, setActiveScreen] = useState('lobby'); // 'lobby', 'fishing', 'photo'
  const [activeModal, setActiveScreenModal] = useState(null); // 'shop', 'bag', 'aquarium', 'auction', 'codex', 'mapSelect', 'settings'
  const [catchRevealFish, setCatchRevealFish] = useState(null);

  // Load initial state from IndexedDB
  const loadData = useCallback(async () => {
    try {
      const pData = await getPlayerData();
      const aFishes = await getAquariumFishes();
      const cList = await getCodexSpecies();
      setPlayer(pData);
      setAquarium(aFishes);
      setCodex(cList);
    } catch (e) {
      console.error('[GameState] Load error:', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Active Potions Timer tick (every 1 second)
  useEffect(() => {
    if (!player || !player.activePotions || player.activePotions.length === 0) return;

    const interval = setInterval(() => {
      const now = Date.now();
      const updatedActive = player.activePotions.filter(p => p.expiresAt > now);

      if (updatedActive.length !== player.activePotions.length) {
        const updatedPlayer = { ...player, activePotions: updatedActive };
        setPlayer(updatedPlayer);
        savePlayerData(updatedPlayer);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [player]);

  // Helper function to update and persist player state
  const updatePlayerState = useCallback(async (updater) => {
    setPlayer(prev => {
      const next = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
      savePlayerData(next);
      return next;
    });
  }, []);

  // Purchase Equipment
  const buyEquipment = useCallback(async (item) => {
    if (!player || player.coins < item.price) return false;
    if (player.ownedEquipment.includes(item.id)) return false;

    const updatedCoins = player.coins - item.price;
    const updatedOwned = [...player.ownedEquipment, item.id];

    await updatePlayerState({
      coins: updatedCoins,
      ownedEquipment: updatedOwned
    });
    return true;
  }, [player, updatePlayerState]);

  // Equip Item
  const equipItem = useCallback(async (category, itemId) => {
    if (!player) return;
    const keyMap = {
      rod: 'equippedRod',
      reel: 'equippedReel',
      line: 'equippedLine',
      hook: 'equippedHook',
      bobber: 'equippedBobber'
    };
    const key = keyMap[category];
    if (key) {
      await updatePlayerState({ [key]: itemId });
    }
  }, [player, updatePlayerState]);

  // Purchase Bait
  const buyBait = useCallback(async (baitId, count = 5) => {
    const bait = BAITS.find(b => b.id === baitId);
    if (!bait || !player) return false;
    const totalCost = bait.price * count;
    if (player.coins < totalCost) return false;

    const currentCount = player.baitInventory[baitId] || 0;
    const updatedBaitInv = {
      ...player.baitInventory,
      [baitId]: currentCount + count
    };

    await updatePlayerState({
      coins: player.coins - totalCost,
      baitInventory: updatedBaitInv
    });
    return true;
  }, [player, updatePlayerState]);

  // Consume Bait
  const consumeBait = useCallback(async (baitId) => {
    if (!player) return false;
    const currentCount = player.baitInventory[baitId] || 0;
    if (currentCount <= 0) return false;

    const updatedBaitInv = {
      ...player.baitInventory,
      [baitId]: currentCount - 1
    };

    await updatePlayerState({ baitInventory: updatedBaitInv });
    return true;
  }, [player, updatePlayerState]);

  // Select Active Bait
  const selectBait = useCallback(async (baitId) => {
    if (!player) return;
    await updatePlayerState({ selectedBait: baitId });
  }, [player, updatePlayerState]);

  // Purchase Potion
  const buyPotion = useCallback(async (potionId) => {
    const potion = POTIONS.find(p => p.id === potionId);
    if (!potion || !player || player.coins < potion.price) return false;

    const currentCount = player.potionInventory[potionId] || 0;
    const updatedPotionInv = {
      ...player.potionInventory,
      [potionId]: currentCount + 1
    };

    await updatePlayerState({
      coins: player.coins - potion.price,
      potionInventory: updatedPotionInv
    });
    return true;
  }, [player, updatePlayerState]);

  // Use Potion
  const usePotion = useCallback(async (potionId) => {
    const potion = POTIONS.find(p => p.id === potionId);
    if (!potion || !player) return false;

    const currentCount = player.potionInventory[potionId] || 0;
    if (currentCount <= 0) return false;

    const expiresAt = Date.now() + potion.durationSec * 1000;
    const newActive = {
      id: potion.id,
      type: potion.type,
      bonus: potion.bonus,
      expiresAt: expiresAt
    };

    // Filter out active potion of same type if present or stack
    const otherActive = player.activePotions.filter(p => p.type !== potion.type);
    const updatedActive = [...otherActive, newActive];

    const updatedPotionInv = {
      ...player.potionInventory,
      [potionId]: currentCount - 1
    };

    await updatePlayerState({
      potionInventory: updatedPotionInv,
      activePotions: updatedActive
    });
    return true;
  }, [player, updatePlayerState]);

  // Catch Fish Logic
  const handleCatchFish = useCallback(async (speciesObj, sizeCm, weightKg, baseVal) => {
    if (!player) return;

    const caughtFish = {
      id: 'fish_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
      speciesId: speciesObj.id,
      name: speciesObj.name,
      tier: speciesObj.tier,
      sizeCm: Math.round(sizeCm * 10) / 10,
      weightKg: Math.round(weightKg * 10) / 10,
      baseValue: baseVal,
      caughtAt: Date.now(),
      mapId: player.currentMap
    };

    // Add to IndexedDB Aquarium
    await addFishToAquarium(caughtFish);
    setAquarium(prev => [caughtFish, ...prev]);

    // Add to Codex
    await addSpeciesToCodex(speciesObj.id);
    setCodex(prev => prev.includes(speciesObj.id) ? prev : [...prev, speciesObj.id]);

    // Update Player Stats & Combo
    const newCombo = player.combo + 1;
    const newStats = {
      totalCaught: player.stats.totalCaught + 1,
      totalCoinsEarned: player.stats.totalCoinsEarned,
      highestValueFish: Math.max(player.stats.highestValueFish, baseVal)
    };

    // Check Quest Progress
    const updatedQuests = [...player.completedQuests];
    QUESTS.forEach(q => {
      if (!updatedQuests.includes(q.id)) {
        // Check if req met
        const tierRank = { COMMON: 1, UNCOMMON: 2, BEST: 3, RARE: 4, EPIC: 5, LEGEND: 6, MYTHOS: 7, SECRET: 8 };
        if (tierRank[speciesObj.tier] >= tierRank[q.reqTierMin]) {
          // Count in aquarium matching tier requirement
          const matchCount = [caughtFish, ...aquarium].filter(f => tierRank[f.tier] >= tierRank[q.reqTierMin]).length;
          if (matchCount >= q.targetCount) {
            updatedQuests.push(q.id);
          }
        }
      }
    });

    await updatePlayerState({
      combo: newCombo,
      stats: newStats,
      completedQuests: updatedQuests
    });

    setCatchRevealFish(caughtFish);
    return caughtFish;
  }, [player, aquarium, updatePlayerState]);

  // Reset combo on escape / line snap
  const resetCombo = useCallback(async () => {
    if (player && player.combo > 0) {
      await updatePlayerState({ combo: 0 });
    }
  }, [player, updatePlayerState]);

  // Direct Sell Fish from Aquarium
  const sellFishFromAquarium = useCallback(async (fishId) => {
    const fishObj = aquarium.find(f => f.id === fishId);
    if (!fishObj || !player) return false;

    // Price formula: base value * size ratio factor
    const sellPrice = Math.round(fishObj.baseValue * (0.8 + (fishObj.sizeCm / 100)));

    await removeFishFromAquarium(fishId);
    setAquarium(prev => prev.filter(f => f.id !== fishId));

    await updatePlayerState({
      coins: player.coins + sellPrice,
      stats: {
        ...player.stats,
        totalCoinsEarned: player.stats.totalCoinsEarned + sellPrice
      }
    });
    return sellPrice;
  }, [aquarium, player, updatePlayerState]);

  // Change Map
  const selectMap = useCallback(async (mapId) => {
    if (!player) return;
    await updatePlayerState({ currentMap: mapId });
  }, [player, updatePlayerState]);

  // Change Graphics Preset
  const setGraphicsPreset = useCallback(async (presetId) => {
    if (!player) return;
    await updatePlayerState({ graphicsPresetId: presetId });
  }, [player, updatePlayerState]);

  // Add Coins (Helper for rewards / debug / sold items)
  const addCoins = useCallback(async (amount) => {
    if (!player) return;
    await updatePlayerState({ coins: player.coins + amount });
  }, [player, updatePlayerState]);

  return {
    player,
    aquarium,
    codex,
    loading,
    activeScreen,
    setActiveScreen,
    activeModal,
    setActiveScreenModal,
    catchRevealFish,
    setCatchRevealFish,
    buyEquipment,
    equipItem,
    buyBait,
    consumeBait,
    selectBait,
    buyPotion,
    usePotion,
    handleCatchFish,
    resetCombo,
    sellFishFromAquarium,
    selectMap,
    setGraphicsPreset,
    addCoins,
    updatePlayerState
  };
}
