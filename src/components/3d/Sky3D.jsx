import React from 'react';
import * as THREE from 'three';

export function Sky3D({ mapTheme }) {
  const topColor = mapTheme?.skyColorTop || '#3FA9F5';
  const bottomColor = mapTheme?.skyColorBottom || '#FFE082';

  return (
    <group>
      {/* Sky Sphere */}
      <mesh scale={[100, 100, 100]}>
        <sphereGeometry args={[1, 32, 16]} />
        <meshBasicMaterial
          color={topColor}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Sun or Moon depending on timeOfDay */}
      {mapTheme?.timeOfDay === 'night' ? (
        // Cartoon Moon
        <group position={[15, 25, -40]}>
          <mesh>
            <sphereGeometry args={[3.5, 16, 16]} />
            <meshBasicMaterial color="#FEF08A" />
          </mesh>
          <pointLight color="#FEF08A" intensity={1.5} distance={100} />
        </group>
      ) : mapTheme?.timeOfDay === 'mystic' ? (
        // Mystic Glowing Orb
        <group position={[0, 20, -50]}>
          <mesh>
            <sphereGeometry args={[4, 16, 16]} />
            <meshBasicMaterial color="#A855F7" />
          </mesh>
          <pointLight color="#A855F7" intensity={2} distance={100} />
        </group>
      ) : (
        // Bright Sunny Sun
        <group position={[-20, 30, -50]}>
          <mesh>
            <sphereGeometry args={[5, 16, 16]} />
            <meshBasicMaterial color="#FFC93C" />
          </mesh>
          <directionalLight color="#FFF4D6" intensity={1.2} position={[-20, 30, -50]} castShadow />
        </group>
      )}

      {/* Map Specific Environment Geometry Props */}
      {mapTheme?.ambientType === 'waterfall' && (
        // Waterfall Cliff Backdrop
        <group position={[0, 10, -35]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[40, 30, 4]} />
            <meshToonMaterial color="#475569" />
          </mesh>
          {/* Waterfall Stream */}
          <mesh position={[0, -2, 2.1]}>
            <planeGeometry args={[12, 26]} />
            <meshBasicMaterial color="#E0F2FE" transparent opacity={0.8} />
          </mesh>
        </group>
      )}

      {mapTheme?.ambientType === 'party' && (
        // Cruise Ship Railing Props
        <group position={[0, 0, -5]}>
          <mesh position={[0, -0.2, 0]}>
            <boxGeometry args={[20, 0.4, 0.3]} />
            <meshToonMaterial color="#CA8A04" />
          </mesh>
          {/* Decorative Lanterns */}
          {[-6, -2, 2, 6].map((x, i) => (
            <mesh key={i} position={[x, 0.3, 0]}>
              <sphereGeometry args={[0.25, 8, 8]} />
              <meshBasicMaterial color="#FFD700" />
            </mesh>
          ))}
        </group>
      )}

      {mapTheme?.ambientType === 'mystic' && (
        // Ancient Rock Silhouettes
        <group position={[0, 2, -25]}>
          <mesh position={[-12, 0, 0]}>
            <coneGeometry args={[4, 12, 5]} />
            <meshToonMaterial color="#312E81" />
          </mesh>
          <mesh position={[14, 0, -5]}>
            <coneGeometry args={[5, 15, 6]} />
            <meshToonMaterial color="#312E81" />
          </mesh>
        </group>
      )}
    </group>
  );
}
