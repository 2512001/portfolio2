import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { getVoxelTextures } from '../textures/voxelAtlas';
import { createWaterfallMaterial } from '../shaders/waterShader';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { VoxelFlowerCluster, VoxelLantern, VoxelSignpost } from './SharedProps';

// Central Fountain Plaza — the navigational heart tying every landmark together!
export function CentralPlaza() {
  const tex = useMemo(() => getVoxelTextures(), []);
  const waterMat = useMemo(() => createWaterfallMaterial(), []);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);

  useFrame((state) => {
    waterMat.uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;
  });

  return (
    <group position={[0, 0.06, -1.5]}>
      {/* Circular mossy cobblestone plaza apron */}
      <mesh receiveShadow>
        <cylinderGeometry args={[6.2, 6.4, 0.18, 16]} />
        <meshStandardMaterial map={tex.cobble} roughness={0.94} />
      </mesh>

      {/* Tiered voxel fountain */}
      <group position={[0, 0.1, 0]}>
        {/* Outer stone basin curb */}
        <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2.35, 2.55, 0.72, 12]} />
          <meshStandardMaterial map={tex.ashlarStone} roughness={0.88} />
        </mesh>
        {/* Glowing turquoise fountain pool */}
        <mesh position={[0, 0.62, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.98, 12]} />
          <meshStandardMaterial color="#20b9b0" emissive="#127c7a" emissiveIntensity={0.45} roughness={0.18} />
        </mesh>
        {/* Center sculpted pedestal */}
        <mesh position={[0, 1.35, 0]} castShadow>
          <boxGeometry args={[0.92, 1.85, 0.92]} />
          <meshStandardMaterial map={tex.ashlarStone} roughness={0.88} />
        </mesh>
        {/* Upper bowl */}
        <mesh position={[0, 2.25, 0]} castShadow>
          <boxGeometry args={[1.85, 0.42, 1.85]} />
          <meshStandardMaterial map={tex.ashlarStone} roughness={0.88} />
        </mesh>
        {/* Water spire falling ribbons */}
        <mesh position={[0, 2.85, 0]}>
          <boxGeometry args={[0.45, 0.9, 0.45]} />
          <meshStandardMaterial color="#b9f9ff" emissive="#3fd4e0" emissiveIntensity={0.5} transparent opacity={0.85} />
        </mesh>
        {[
          [0, 0.92],
          [0, -0.92],
          [0.92, 0],
          [-0.92, 0],
        ].map(([x, z], i) => (
          <mesh key={i} position={[x, 1.45, z]} rotation={[0, i >= 2 ? Math.PI / 2 : 0, 0]} material={waterMat}>
            <planeGeometry args={[0.55, 1.65]} />
          </mesh>
        ))}
      </group>

      {/* Four brass corner plaza lanterns */}
      {[
        [4.2, 4.2],
        [-4.2, 4.2],
        [4.2, -4.2],
        [-4.2, -4.2],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0.1, z]}>
          <mesh position={[0, 1.5, 0]} castShadow>
            <boxGeometry args={[0.2, 3.0, 0.2]} />
            <meshStandardMaterial map={tex.timber} roughness={0.9} />
          </mesh>
          <VoxelLantern position={[0, 3.15, 0]} scale={0.92} />
        </group>
      ))}

      {/* Wooden benches + colorful planters */}
      <mesh position={[0, 0.35, 4.8]} castShadow>
        <boxGeometry args={[2.3, 0.42, 0.72]} />
        <meshStandardMaterial map={tex.plank} roughness={0.86} />
      </mesh>
      <VoxelFlowerCluster position={[2.8, 0.1, 4.5]} color="#e63946" />
      <VoxelFlowerCluster position={[-2.8, 0.1, 4.5]} color="#f9c74f" />

      {/* Central directional pixel-lettered signpost */}
      <VoxelSignpost
        position={[-3.2, 0.1, -1.8]}
        rotation={[0, 0.42, 0]}
        title="PLAZA HUB"
        subtitle="GUILD · CASTLE · FORGE"
        width={2.6}
        height={0.78}
      />
    </group>
  );
}
