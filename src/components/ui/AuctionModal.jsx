import React, { useState, useEffect } from 'react';
import { WoodPanel, WoodButton } from './WoodPanel';
import { TierBadge } from './TierBadge';
import { getAuctionData, saveAuctionData } from '../../db/db';
import { FISH_SPECIES } from '../../data/fishes';
import { playUiClickSFX } from '../../audio/soundEngine';

export function AuctionModal({ player, aquarium, addCoins, removeFishFromAquarium, onClose }) {
  const [auctionState, setAuctionState] = useState({ botListings: [], playerListings: [] });
  const [tab, setTab] = useState('market'); // 'market', 'sell'
  const [selectedFishToList, setSelectedFishToList] = useState(null);
  const [askingPrice, setAskingPrice] = useState(100);

  // Load / Generate Auction State
  useEffect(() => {
    async function loadAuction() {
      let data = await getAuctionData();
      const now = Date.now();

      if (!data || !data.botListings || data.botListings.length === 0) {
        data = generateFreshBotListings(now);
        await saveAuctionData(data);
      } else {
        // Check 1-minute Sold Out refresh for slots
        let updated = false;
        const newBotListings = data.botListings.map(slot => {
          if (slot.isSold && now - slot.soldAt > 60000) {
            updated = true;
            return generateRandomBotSlot(now);
          }
          return slot;
        });

        // Process Bot Buyers for Player Listings
        const newPlayerListings = data.playerListings.map(pSlot => {
          if (pSlot.status === 'active') {
            // Calculate sold chance based strictly on Asking Price / Base Value ratio
            const ratio = pSlot.price / pSlot.baseValue;
            let chancePerCheck = 0.2; // base
            if (ratio <= 1.0) chancePerCheck = 0.8;
            else if (ratio <= 2.0) chancePerCheck = 0.5;
            else if (ratio <= 3.0) chancePerCheck = 0.25;
            else chancePerCheck = 0.08;

            if (Math.random() < chancePerCheck) {
              updated = true;
              const payout = Math.round(pSlot.price * 0.95); // 5% commission
              addCoins(payout);
              return { ...pSlot, status: 'sold', soldAt: now };
            }
          }
          return pSlot;
        });

        if (updated) {
          data = { botListings: newBotListings, playerListings: newPlayerListings, lastGeneratedTime: now };
          await saveAuctionData(data);
        }
      }
      setAuctionState(data);
    }
    loadAuction();
  }, [addCoins]);

  // Generate Initial Bot Slots
  function generateFreshBotListings(now) {
    const slots = [];
    for (let i = 0; i < 6; i++) {
      slots.push(generateRandomBotSlot(now));
    }
    return { botListings: slots, playerListings: [], lastGeneratedTime: now };
  }

  function generateRandomBotSlot(now) {
    const randomSpecies = FISH_SPECIES[Math.floor(Math.random() * FISH_SPECIES.length)];
    const size = Math.round((randomSpecies.minSizeCm + Math.random() * (randomSpecies.maxSizeCm - randomSpecies.minSizeCm)) * 10) / 10;
    const weight = Math.round((randomSpecies.minWeightKg + Math.random() * (randomSpecies.maxWeightKg - randomSpecies.minWeightKg)) * 10) / 10;
    const priceVar = 0.85 + Math.random() * 0.4;
    const price = Math.round(randomSpecies.baseValue * priceVar);

    return {
      id: 'bot_listing_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
      speciesId: randomSpecies.id,
      name: randomSpecies.name,
      tier: randomSpecies.tier,
      sizeCm: size,
      weightKg: weight,
      baseValue: randomSpecies.baseValue,
      price: price,
      sellerName: 'Nelayan Bot #' + Math.floor(10 + Math.random() * 90),
      isSold: false,
      soldAt: 0
    };
  }

  // Player Buy Bot Listing
  const handleBuyBotListing = async (slot) => {
    if (player.coins < slot.price || slot.isSold) return;
    playUiClickSFX();

    // Deduct coins
    addCoins(-slot.price);

    // Mark slot as Sold for 1 minute
    const now = Date.now();
    const updatedBot = auctionState.botListings.map(s => s.id === slot.id ? { ...s, isSold: true, soldAt: now } : s);
    const updatedState = { ...auctionState, botListings: updatedBot };

    setAuctionState(updatedState);
    await saveAuctionData(updatedState);
  };

  // Player Create Listing
  const handleCreatePlayerListing = async () => {
    if (!selectedFishToList) return;
    const maxPrice = selectedFishToList.baseValue * 4;
    const finalPrice = Math.min(askingPrice, maxPrice);
    const listingFee = Math.ceil(finalPrice * 0.02); // 2% fee

    if (player.coins < listingFee) return;

    playUiClickSFX();
    addCoins(-listingFee);

    const now = Date.now();
    const newListing = {
      id: 'p_listing_' + Date.now(),
      aquariumFishId: selectedFishToList.id,
      speciesId: selectedFishToList.speciesId,
      name: selectedFishToList.name,
      tier: selectedFishToList.tier,
      sizeCm: selectedFishToList.sizeCm,
      weightKg: selectedFishToList.weightKg,
      price: finalPrice,
      baseValue: selectedFishToList.baseValue,
      listedAt: now,
      status: 'active'
    };

    // Remove fish from aquarium
    if (removeFishFromAquarium) {
      await removeFishFromAquarium(selectedFishToList.id);
    }

    const updatedPlayerListings = [newListing, ...(auctionState.playerListings || [])];
    const updatedState = { ...auctionState, playerListings: updatedPlayerListings };

    setAuctionState(updatedState);
    await saveAuctionData(updatedState);

    setSelectedFishToList(null);
  };

  return (
    <WoodPanel title="🏛️ Pasar Lelang Bobber Bay" onClose={onClose} width="720px">
      <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
        <WoodButton color={tab === 'market' ? 'blue' : 'yellow'} onClick={() => { playUiClickSFX(); setTab('market'); }}>
          🛒 Pasar Lelang Bot
        </WoodButton>
        <WoodButton color={tab === 'sell' ? 'blue' : 'yellow'} onClick={() => { playUiClickSFX(); setTab('sell'); }}>
          🏷️ Pasang Lelang Saya
        </WoodButton>
      </div>

      {tab === 'market' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px', maxHeight: '50vh', overflowY: 'auto' }}>
          {auctionState.botListings.map(slot => (
            <div key={slot.id} style={{ background: '#5C3A1E', padding: '12px', borderRadius: '12px', border: '2px solid #381E0B' }}>
              <div style={{ marginBottom: '6px' }}><TierBadge tierId={slot.tier} /></div>
              <h4 className="text-cartoon" style={{ margin: '4px 0' }}>{slot.name}</h4>
              <div style={{ fontSize: '0.8rem', color: '#FFF4D6' }}>{slot.sizeCm} cm | {slot.weightKg} kg</div>
              <div style={{ fontSize: '0.75rem', color: '#D9A566', margin: '4px 0' }}>Penjual: {slot.sellerName}</div>
              <div style={{ fontSize: '0.9rem', color: '#FFE600', fontWeight: 800, margin: '6px 0' }}>Harga: 🐚 {slot.price}</div>

              {slot.isSold ? (
                <WoodButton color="red" disabled style={{ width: '100%' }}>TERJUAL</WoodButton>
              ) : (
                <WoodButton 
                  color="yellow" 
                  disabled={player.coins < slot.price}
                  onClick={() => handleBuyBotListing(slot)}
                  style={{ width: '100%' }}
                >
                  Beli 🐚 {slot.price}
                </WoodButton>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === 'sell' && (
        <div>
          <h4 className="text-cartoon" style={{ margin: '0 0 10px 0' }}>Pilih Ikan dari Akuarium untuk Dilelang:</h4>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '10px', maxHeight: '30vh', overflowY: 'auto', marginBottom: '16px' }}>
            {aquarium.map(fish => (
              <div 
                key={fish.id} 
                style={{ 
                  background: selectedFishToList?.id === fish.id ? '#8B5A2B' : '#5C3A1E', 
                  padding: '8px', 
                  borderRadius: '10px', 
                  border: selectedFishToList?.id === fish.id ? '3px solid #FFC93C' : '2px solid #381E0B',
                  cursor: 'pointer',
                  textAlign: 'center'
                }}
                onClick={() => {
                  playUiClickSFX();
                  setSelectedFishToList(fish);
                  setAskingPrice(fish.baseValue);
                }}
              >
                <TierBadge tierId={fish.tier} />
                <div style={{ fontWeight: 700, fontSize: '0.9rem', margin: '4px 0' }}>{fish.name}</div>
                <div style={{ fontSize: '0.75rem', color: '#FFF4D6' }}>Base: 🐚 {fish.baseValue}</div>
              </div>
            ))}
          </div>

          {selectedFishToList && (
            <div style={{ background: '#5C3A1E', padding: '14px', borderRadius: '12px', border: '2px solid #381E0B' }}>
              <h4 className="text-cartoon" style={{ margin: '0 0 8px 0' }}>Atur Harga Lelang: {selectedFishToList.name}</h4>
              <div style={{ fontSize: '0.85rem', color: '#FFF4D6', marginBottom: '10px' }}>
                Base Value: 🐚 {selectedFishToList.baseValue} | Maksimal (4x): <strong style={{ color: '#FFE600' }}>🐚 {selectedFishToList.baseValue * 4}</strong>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <input 
                  type="range" 
                  min={selectedFishToList.baseValue} 
                  max={selectedFishToList.baseValue * 4} 
                  value={askingPrice} 
                  onChange={e => setAskingPrice(Number(e.target.value))}
                  style={{ flex: 1 }}
                />
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#FFE600' }}>🐚 {askingPrice}</span>
              </div>

              <div style={{ fontSize: '0.8rem', color: '#D9A566', marginBottom: '12px' }}>
                Biaya Pasang (2% dimuka): 🐚 {Math.ceil(askingPrice * 0.02)} | Komisi saat Laku: 5%
              </div>

              <WoodButton 
                color="green" 
                disabled={player.coins < Math.ceil(askingPrice * 0.02)}
                onClick={handleCreatePlayerListing}
                style={{ width: '100%' }}
              >
                Pasang Lelang (Biaya 🐚 {Math.ceil(askingPrice * 0.02)})
              </WoodButton>
            </div>
          )}
        </div>
      )}
    </WoodPanel>
  );
}
