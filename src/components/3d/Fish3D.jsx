import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// 3D Cartoon Animated Fish Model
export function Fish3D({ fish, scale = 1, showEffects = true, position = [0, 0, 0], rotation = [0, 0, 0] }) {
  const groupRef = useRef();
  const tailRef = useRef();

  const color1 = fish.color3d || '#3B82F6';
  const color2 = fish.secondaryColor3d || '#60A5FA';
  const bodyShape = fish.bodyShape || 'torpedo';
  const tier = fish.tier || 'COMMON';

  // Procedural Swim Animation
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 2 + (fish.id ? fish.id.length : 0)) * 0.1;
    }
    if (tailRef.current) {
      tailRef.current.rotation.y = Math.sin(t * 8) * 0.35;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={[scale, scale, scale]}>
      {/* Main Fish Body Geometry based on shape */}
      <group>
        {bodyShape === 'clown' || bodyShape === 'goldfish' ? (
          // Oval Round Body
          <mesh>
            <sphereGeometry args={[0.5, 16, 16]} />
            <meshToonMaterial color={color1} />
          </mesh>
        ) : bodyShape === 'flat' || bodyShape === 'puffer' ? (
          // Disc / Sphere Body
          <mesh scale={[1, 1.2, 0.4]}>
            <sphereGeometry args={[0.55, 16, 16]} />
            <meshToonMaterial color={color1} />
          </mesh>
        ) : bodyShape === 'ray' ? (
          // Flat Diamond Ray
          <mesh scale={[1.6, 0.15, 1.2]}>
            <coneGeometry args={[0.6, 0.4, 4]} />
            <meshToonMaterial color={color1} />
          </mesh>
        ) : bodyShape === 'eel' || bodyShape === 'catfish' ? (
          // Long Eel Cylinder
          <mesh scale={[0.25, 0.25, 1.4]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.3, 0.15, 1.2, 12]} />
            <meshToonMaterial color={color1} />
          </mesh>
        ) : (
          // Standard Torpedo / Shark / Sailfish
          <mesh scale={[0.4, 0.5, 1.2]} rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.5, 1.3, 16]} />
            <meshToonMaterial color={color1} />
          </mesh>
        )}

        {/* Secondary Color Stripes / Details */}
        <mesh position={[0, 0, 0.1]} scale={[0.42, 0.52, 0.3]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.48, 0.48, 0.3, 12]} />
          <meshToonMaterial color={color2} />
        </mesh>

        {/* Cute Cartoon Eyes */}
        <mesh position={[0.2, 0.15, 0.35]}>
          <sphereGeometry args={[0.09, 8, 8]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
        <mesh position={[0.23, 0.15, 0.39]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshBasicMaterial color="#000000" />
        </mesh>
        <mesh position={[-0.2, 0.15, 0.35]}>
          <sphereGeometry args={[0.09, 8, 8]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
        <mesh position={[-0.23, 0.15, 0.39]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshBasicMaterial color="#000000" />
        </mesh>

        {/* Animated Tail Fin */}
        <group ref={tailRef} position={[0, 0, -0.6]}>
          <mesh scale={[0.08, 0.45, 0.4]} rotation={[0, 0, 0]}>
            <coneGeometry args={[0.5, 0.8, 3]} />
            <meshToonMaterial color={color2} />
          </mesh>
        </group>
      </group>

      {/* Tier Visual Effects */}
      {showEffects && (
        <group>
          {tier === 'BEST' && (
            // Bubbles trail
            <mesh position={[0, 0.3, 0]}>
              <sphereGeometry args={[0.08, 8, 8]} />
              <meshBasicMaterial color="#06B6D4" transparent opacity={0.6} />
            </mesh>
          )}

          {tier === 'RARE' && (
            // Blue Glow Outline
            <mesh scale={[1.2, 1.2, 1.2]}>
              <sphereGeometry args={[0.55, 8, 8]} />
              <meshBasicMaterial color="#3B82F6" wireframe transparent opacity={0.3} />
            </mesh>
          )}

          {tier === 'EPIC' && (
            // Floating Magenta Light Particles
            <mesh position={[0, 0.4, 0]}>
              <octahedronGeometry args={[0.15, 0]} />
              <meshBasicMaterial color="#D946EF" transparent opacity={0.8} />
            </mesh>
          )}

          {tier === 'LEGEND' && (
            // Golden Aura + Light Beam
            <group>
              <mesh scale={[1.3, 1.3, 1.3]}>
                <sphereGeometry args={[0.6, 12, 12]} />
                <meshBasicMaterial color="#EAB308" transparent opacity={0.25} />
              </mesh>
              <mesh position={[0, 0.8, 0]}>
                <cylinderGeometry args={[0.05, 0.4, 1.5, 8]} />
                <meshBasicMaterial color="#FEF08A" transparent opacity={0.3} />
              </mesh>
            </group>
          )}

          {tier === 'MYTHOS' && (
            // Purple Distortion Aura
            <group>
              <mesh scale={[1.4, 1.4, 1.4]}>
                <dodecahedronGeometry args={[0.6, 0]} />
                <meshBasicMaterial color="#9333EA" wireframe transparent opacity={0.4} />
              </mesh>
            </group>
          )}

          {tier === 'SECRET' && (
            // Rainbow Shimmer Hologram Aura
            <group>
              <mesh scale={[1.5, 1.5, 1.5]}>
                <icosahedronGeometry args={[0.65, 1]} />
                <meshBasicMaterial color="#FFD700" wireframe transparent opacity={0.6} />
              </mesh>
            </group>
          )}
        </group>
      )}
    </group>
  );
}
