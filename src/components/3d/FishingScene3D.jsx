import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Sky3D } from './Sky3D';
import { Water3D } from './Water3D';
import { FPPArms3D } from './FPPArms3D';
import { Birds3D } from './Birds3D';
import { DistantShip3D } from './DistantShip3D';
import { Fish3D } from './Fish3D';
import { MAPS } from '../../data/maps';

function InteractiveFishingWorld({ 
  mapId, 
  fishingState, 
  chargeLevel, 
  bobberPos, 
  equippedRodId,
  equippedReelId,
  equippedBobberId,
  hookedFish,
  isBirdLanded,
  isShipPassing,
  onScareBird,
  onSelectCastSpot 
}) {
  const currentMap = MAPS.find(m => m.id === mapId) || MAPS[0];
  const cameraGroupRef = useRef();

  // Water Click Handler for Cast Spot Selection
  const handleWaterClick = (e) => {
    e.stopPropagation();
    if (fishingState === 'idle' || fishingState === 'selecting') {
      const point = e.point;
      onSelectCastSpot([point.x, point.y, point.z]);
    }
  };

  return (
    <group>
      {/* Dynamic Map Skybox & Lighting */}
      <Sky3D mapTheme={currentMap.theme} />

      {/* Styled Cartoon Water Surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} onClick={handleWaterClick}>
        <planeGeometry args={[200, 200]} />
        <meshToonMaterial color={currentMap.theme.waterColor} transparent opacity={0.88} />
      </mesh>

      {/* First Person Arms & Fishing Rig */}
      <FPPArms3D
        fishingState={fishingState}
        chargeLevel={chargeLevel}
        bobberPos={bobberPos}
        equippedRodId={equippedRodId}
        equippedReelId={equippedReelId}
        equippedBobberId={equippedBobberId}
      />

      {/* Hooked Fish Jump / Reeling Visual */}
      {(fishingState === 'reeling' || fishingState === 'caught') && hookedFish && (
        <Fish3D
          fish={hookedFish}
          position={fishingState === 'caught' ? [0, 0.2, -1.2] : [bobberPos[0], bobberPos[1] + 0.3, bobberPos[2]]}
          rotation={[0, 0, fishingState === 'caught' ? 0.3 : 0]}
          scale={0.8}
          showEffects={true}
        />
      )}

      {/* Birds Event Component */}
      <Birds3D isLanded={isBirdLanded} onScareBird={onScareBird} />

      {/* Distant Ship Event Component */}
      <DistantShip3D isPassing={isShipPassing} />
    </group>
  );
}

export function FishingScene3D(props) {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
      <Canvas camera={{ position: [0, 0, 0], fov: 65 }}>
        <InteractiveFishingWorld {...props} />
      </Canvas>
    </div>
  );
}
