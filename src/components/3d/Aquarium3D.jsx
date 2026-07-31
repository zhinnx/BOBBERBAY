import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Fish3D } from './Fish3D';
import { Water3D } from './Water3D';
import { FISH_SPECIES } from '../../data/fishes';

function AquariumTank({ caughtFishes }) {
  const groupRef = useRef();

  // Determine fishes to display in aquarium (up to 12 fishes for clean performance)
  const displayList = caughtFishes.length > 0 ? caughtFishes.slice(0, 12) : [
    { id: 'starter_clown', speciesId: 'ikan_badut', name: 'Ikan Badut', tier: 'COMMON' }
  ];

  return (
    <group ref={groupRef}>
      {/* Ambient Lighting */}
      <ambientLight intensity={0.8} />
      <directionalLight position={[10, 20, 10]} intensity={1.2} />

      {/* Water Surface */}
      <Water3D color="#06B6D4" size={60} />

      {/* Swimming Fishes in Aquarium */}
      {displayList.map((f, i) => {
        const speciesObj = FISH_SPECIES.find(s => s.id === f.speciesId) || FISH_SPECIES[0];
        const fishData = { ...speciesObj, ...f };

        // Spread fishes in 3D aquarium tank radius
        const angle = (i / displayList.length) * Math.PI * 2;
        const radius = 2.5 + (i % 3) * 0.8;
        const posX = Math.cos(angle) * radius;
        const posZ = -4 + Math.sin(angle) * radius;
        const posY = -0.5 + (i % 4) * 0.5;

        return (
          <Fish3D
            key={f.id || i}
            fish={fishData}
            position={[posX, posY, posZ]}
            rotation={[0, angle + Math.PI / 2, 0]}
            scale={0.8}
            showEffects={true}
          />
        );
      })}
    </group>
  );
}

export function Aquarium3D({ caughtFishes = [] }) {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
      <Canvas camera={{ position: [0, 1, 4], fov: 60 }}>
        <AquariumTank caughtFishes={caughtFishes} />
      </Canvas>
    </div>
  );
}
