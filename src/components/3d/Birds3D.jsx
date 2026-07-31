import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { playBirdScareSFX } from '../../audio/soundEngine';

export function Birds3D({ isLanded, onScareBird }) {
  const birdRef = useRef();
  const wingLeftRef = useRef();
  const wingRightRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (!birdRef.current) return;

    if (isLanded) {
      // Landed on boat railing right in front of player
      birdRef.current.position.set(0.8, -0.2, -1.8);
      birdRef.current.rotation.set(0, -0.4, 0);

      // Idle head peck
      birdRef.current.position.y = -0.2 + Math.sin(t * 4) * 0.01;
    } else {
      // Flying in sky circle
      const angle = t * 0.3;
      birdRef.current.position.x = Math.cos(angle) * 18;
      birdRef.current.position.z = Math.sin(angle) * 18 - 10;
      birdRef.current.position.y = 8 + Math.sin(t * 1.5) * 1.5;
      birdRef.current.rotation.y = -angle + Math.PI / 2;

      // Flapping wings
      if (wingLeftRef.current && wingRightRef.current) {
        wingLeftRef.current.rotation.z = Math.sin(t * 8) * 0.4;
        wingRightRef.current.rotation.z = -Math.sin(t * 8) * 0.4;
      }
    }
  });

  const handleClick = (e) => {
    e.stopPropagation();
    if (isLanded) {
      playBirdScareSFX();
      if (onScareBird) onScareBird();
    }
  };

  return (
    <group ref={birdRef} onClick={handleClick} cursor={isLanded ? 'pointer' : 'default'}>
      {/* Cartoon Seagull / Bird Body */}
      <mesh>
        <coneGeometry args={[0.2, 0.6, 8]} rotation={[Math.PI / 2, 0, 0]} />
        <meshToonMaterial color="#F8FAFC" />
      </mesh>

      {/* Bird Head & Beak */}
      <mesh position={[0, 0.1, 0.35]}>
        <sphereGeometry args={[0.15, 8, 8]} />
        <meshToonMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[0, 0.08, 0.5]}>
        <coneGeometry args={[0.06, 0.2, 8]} rotation={[Math.PI / 2, 0, 0]} />
        <meshToonMaterial color="#F59E0B" />
      </mesh>

      {/* Wings */}
      <group ref={wingLeftRef} position={[-0.2, 0.05, 0]}>
        <mesh scale={[0.8, 0.05, 0.4]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshToonMaterial color="#CBD5E1" />
        </mesh>
      </group>

      <group ref={wingRightRef} position={[0.2, 0.05, 0]}>
        <mesh scale={[0.8, 0.05, 0.4]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshToonMaterial color="#CBD5E1" />
        </mesh>
      </group>
    </group>
  );
}
