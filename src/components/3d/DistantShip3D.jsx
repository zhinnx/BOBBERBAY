import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function DistantShip3D({ isPassing }) {
  const shipRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (shipRef.current && isPassing) {
      // Slowly move across horizon
      const progress = (t % 60) / 60;
      shipRef.current.position.x = -40 + progress * 80;
    }
  });

  if (!isPassing) return null;

  return (
    <group ref={shipRef} position={[-40, 0.2, -35]}>
      {/* Cartoon Ship Hull */}
      <mesh>
        <boxGeometry args={[6, 2, 2]} />
        <meshToonMaterial color="#1E293B" />
      </mesh>
      {/* Cabin */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[3, 1.2, 1.5]} />
        <meshToonMaterial color="#E2E8F0" />
      </mesh>
      {/* Smokestack */}
      <mesh position={[0.8, 2.5, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 1, 8]} />
        <meshToonMaterial color="#EF4444" />
      </mesh>
    </group>
  );
}
