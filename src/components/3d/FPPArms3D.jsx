import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { RODS, REELS, LINES, HOOKS, BOBBERS } from '../../data/equipment';

export function FPPArms3D({ 
  fishingState, 
  chargeLevel = 1, 
  bobberPos = [0, -0.4, -6],
  equippedRodId = 'rod_bamboo',
  equippedReelId = 'reel_standard',
  equippedBobberId = 'bobber_cork'
}) {
  const armGroupRef = useRef();
  const rodRef = useRef();
  const reelHandleRef = useRef();
  const bobberRef = useRef();

  const equippedRod = RODS.find(r => r.id === equippedRodId) || RODS[0];
  const equippedReel = REELS.find(r => r.id === equippedReelId) || REELS[0];
  const equippedBobber = BOBBERS.find(b => b.id === equippedBobberId) || BOBBERS[0];

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (!armGroupRef.current) return;

    if (fishingState === 'idle') {
      // Gentle breathing idle sway
      armGroupRef.current.position.y = -0.8 + Math.sin(t * 1.5) * 0.02;
      armGroupRef.current.rotation.x = 0.1 + Math.sin(t * 1.2) * 0.01;
    } else if (fishingState === 'charging') {
      // Bend rod back proportional to charge level (x1 - x5)
      const chargeBend = (chargeLevel / 5) * 0.35;
      armGroupRef.current.rotation.x = -0.2 - chargeBend;
      armGroupRef.current.position.y = -0.7;
    } else if (fishingState === 'waiting') {
      // Gentle floating waiting
      armGroupRef.current.position.y = -0.75 + Math.sin(t * 2) * 0.01;
      armGroupRef.current.rotation.x = 0.05;
    } else if (fishingState === 'hooking') {
      // Sharp jerk upward
      armGroupRef.current.rotation.x = 0.45;
      armGroupRef.current.position.y = -0.5;
    } else if (fishingState === 'reeling') {
      // Rapid reel handle spinning & tension shake
      armGroupRef.current.position.y = -0.7 + (Math.random() - 0.5) * 0.02;
      armGroupRef.current.position.x = 0.5 + (Math.random() - 0.5) * 0.02;
      if (reelHandleRef.current) {
        reelHandleRef.current.rotation.z += 0.3;
      }
    } else if (fishingState === 'caught') {
      // Raised rod victory pose
      armGroupRef.current.position.y = -0.3;
      armGroupRef.current.rotation.x = 0.3;
    }

    // Bobber animation floating on water
    if (bobberRef.current && (fishingState === 'waiting' || fishingState === 'reeling')) {
      bobberRef.current.position.y = bobberPos[1] + Math.sin(t * 3) * 0.05;
    }
  });

  return (
    <group>
      {/* Arms & Rod Rig (First Person Perspective) */}
      <group ref={armGroupRef} position={[0.5, -0.8, -0.8]} rotation={[0.1, -0.1, 0]}>
        {/* Right Hand holding Rod */}
        <mesh position={[0, 0, 0]}>
          <capsuleGeometry args={[0.08, 0.3, 8, 8]} />
          <meshToonMaterial color="#F59E0B" /> {/* Cartoon Skin Tone */}
        </mesh>

        {/* Fishing Rod Handle & Shaft */}
        <group ref={rodRef} position={[0, 0.1, -0.1]} rotation={[-0.2, 0, 0]}>
          {/* Handle */}
          <mesh position={[0, 0, -0.2]}>
            <cylinderGeometry args={[0.035, 0.035, 0.5, 12]} rotation={[Math.PI / 2, 0, 0]} />
            <meshToonMaterial color="#334155" />
          </mesh>

          {/* Reel Mounted on Rod */}
          <group position={[0, 0.05, -0.3]}>
            <mesh>
              <cylinderGeometry args={[0.06, 0.06, 0.08, 12]} />
              <meshToonMaterial color={equippedReel.color} />
            </mesh>

            {/* Reel Handle (Left hand spins this) */}
            <group ref={reelHandleRef} position={[-0.08, 0, 0]}>
              <mesh position={[0, 0, 0.04]}>
                <boxGeometry args={[0.02, 0.12, 0.02]} />
                <meshToonMaterial color="#000000" />
              </mesh>
            </group>
          </group>

          {/* Long Rod Shaft */}
          <mesh position={[0, 0.1, -1.8]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.01, 0.03, 2.8, 12]} />
            <meshToonMaterial color={equippedRod.color} />
          </mesh>
        </group>
      </group>

      {/* Floating Bobber on Water */}
      {(fishingState === 'waiting' || fishingState === 'reeling') && (
        <group ref={bobberRef} position={bobberPos}>
          {/* Bobber Top */}
          <mesh position={[0, 0.1, 0]}>
            <sphereGeometry args={[0.12, 12, 12]} />
            <meshToonMaterial color={equippedBobber.color} />
          </mesh>
          {/* Bobber Base */}
          <mesh position={[0, -0.05, 0]}>
            <cylinderGeometry args={[0.1, 0.02, 0.15, 12]} />
            <meshToonMaterial color="#FFFFFF" />
          </mesh>
        </group>
      )}
    </group>
  );
}
