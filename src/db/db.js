import { openDB } from 'idb';

const DB_NAME = 'BobberBayDB';
const DB_VERSION = 1;

// Simple checksum generator for auction data anti-tamper check
export function generateChecksum(dataObj) {
  const str = JSON.stringify(dataObj);
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return hash.toString(16);
}

export async function initDB() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('playerData')) {
        db.createObjectStore('playerData');
      }
      if (!db.objectStoreNames.contains('aquariumStore')) {
        db.createObjectStore('aquariumStore', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('auctionStore')) {
        db.createObjectStore('auctionStore');
      }
      if (!db.objectStoreNames.contains('codexStore')) {
        db.createObjectStore('codexStore');
      }
    }
  });
}

// Player Data
export async function getPlayerData() {
  const db = await initDB();
  const data = await db.get('playerData', 'main');
  if (!data) {
    const initialData = {
      coins: 500,
      equippedRod: 'rod_bamboo',
      equippedReel: 'reel_standard',
      equippedLine: 'line_cotton',
      equippedHook: 'hook_iron',
      equippedBobber: 'bobber_cork',
      selectedBait: 'bait_worm',
      ownedEquipment: ['rod_bamboo', 'reel_standard', 'line_cotton', 'hook_iron', 'bobber_cork'],
      baitInventory: {
        bait_worm: 25,
        bait_shrimp: 5,
        bait_magic: 0
      },
      potionInventory: {
        lucky_1_1m: 1,
        strength_1_1m: 1
      },
      activePotions: [],
      completedQuests: [],
      currentMap: 'teluk_karang',
      graphicsPresetId: 'better_smooth',
      combo: 0,
      stats: {
        totalCaught: 0,
        totalCoinsEarned: 0,
        highestValueFish: 0
      }
    };
    await db.put('playerData', initialData, 'main');
    return initialData;
  }
  return data;
}

export async function savePlayerData(data) {
  const db = await initDB();
  await db.put('playerData', data, 'main');
}

// Aquarium (Caught Fishes)
export async function getAquariumFishes() {
  const db = await initDB();
  return db.getAll('aquariumStore');
}

export async function addFishToAquarium(fish) {
  const db = await initDB();
  await db.put('aquariumStore', fish);
}

export async function removeFishFromAquarium(fishId) {
  const db = await initDB();
  await db.delete('aquariumStore', fishId);
}

// Codex (Caught species IDs)
export async function getCodexSpecies() {
  const db = await initDB();
  const list = await db.get('codexStore', 'speciesList');
  return list || [];
}

export async function addSpeciesToCodex(speciesId) {
  const db = await initDB();
  const current = (await db.get('codexStore', 'speciesList')) || [];
  if (!current.includes(speciesId)) {
    current.push(speciesId);
    await db.put('codexStore', current, 'speciesList');
  }
}

// Auction Store
export async function getAuctionData() {
  const db = await initDB();
  const data = await db.get('auctionStore', 'auctionState');
  if (!data) {
    return null;
  }
  // Verify checksum
  const { checksum, ...rest } = data;
  const expectedHash = generateChecksum(rest);
  if (checksum !== expectedHash) {
    console.warn('[Auction] Anti-tamper checksum mismatch! Regenerating auction state.');
    return null;
  }
  return data;
}

export async function saveAuctionData(auctionState) {
  const db = await initDB();
  const { checksum, ...dataToHash } = auctionState;
  const newHash = generateChecksum(dataToHash);
  const payload = {
    ...dataToHash,
    checksum: newHash
  };
  await db.put('auctionStore', payload, 'auctionState');
}
