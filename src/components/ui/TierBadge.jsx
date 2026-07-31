import React from 'react';
import { FISH_TIERS } from '../../data/fishes';

export function TierBadge({ tierId }) {
  const tierInfo = FISH_TIERS[tierId] || FISH_TIERS.COMMON;

  if (tierId === 'SECRET') {
    return (
      <span className="tier-badge tier-badge-secret">
        ✨ SECRET ✨
      </span>
    );
  }

  return (
    <span 
      className="tier-badge" 
      style={{ 
        background: tierInfo.bgGradient,
        color: '#FFFFFF',
        borderColor: '#381E0B'
      }}
    >
      {tierInfo.label.toUpperCase()}
    </span>
  );
}
