import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { getVoxelTextures } from '../textures/voxelAtlas';
import { createWaterfallMaterial } from '../shaders/waterShader';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { GlowingWindow, VoxelSignpost } from './SharedProps';

// Sunlit Hilltop Castle perched on a dramatic terraced cliff behind the village
// with arched stone aqueducts, cascading multi-tier waterfalls, turquoise-tipped spires & exhibition terrace!
export function HilltopCastle() {
  const tex = useMemo(() => getVoxelTextures(), []);
  const waterfallMat = useMemo(() => createWaterfallMaterial(), []);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);
  const openPanel = usePortfolioStore((s) => s.openPanel);

  useFrame((state) => {
    waterfallMat.uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;
  });

  const CastleSpire = ({
    pos,
    height = 7.5,
    radius = 1.6,
    roofHeight = 4.6,
  }: {
    pos: [number, number, number];
    height?: number;
    radius?: number;
    roofHeight?: number;
  }) => (
    <group position={pos}>
      {/* Sandstone tower shaft */}
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[radius * 2, height, radius * 2]} />
        <meshStandardMaterial map={tex.ashlarStone} roughness={0.88} />
      </mesh>
      {/* Warm golden windows */}
      <GlowingWindow position={[0, height - 1.6, radius + 0.04]} size={[0.62, 1.05]} />
      {/* Crenellated parapet */}
      <mesh position={[0, height + 0.25, 0]} castShadow>
        <boxGeometry args={[radius * 2 + 0.45, 0.55, radius * 2 + 0.45]} />
        <meshStandardMaterial map={tex.ashlarStone} roughness={0.88} />
      </mesh>
      {/* Stepped turquoise spire roof */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh key={i} position={[0, height + 0.8 + i * (roofHeight / 5), 0]} castShadow>
          <boxGeometry
            args={[
              Math.max(0.32, (radius * 2 + 0.65) * (1 - i * 0.2)),
              roofHeight / 5 + 0.14,
              Math.max(0.32, (radius * 2 + 0.65) * (1 - i * 0.2)),
            ]}
          />
          <meshStandardMaterial map={tex.tealRoof} roughness={0.62} metalness={0.22} />
        </mesh>
      ))}
      {/* Golden spire finial + banner */}
      <mesh position={[0, height + roofHeight + 1.0, 0]}>
        <boxGeometry args={[0.16, 1.6, 0.16]} />
        <meshStandardMaterial color="#f5c95e" metalness={0.75} roughness={0.3} />
      </mesh>
      <mesh position={[0.45, height + roofHeight + 1.25, 0]}>
        <boxGeometry args={[0.9, 0.45, 0.08]} />
        <meshStandardMaterial color="#e6a938" roughness={0.6} />
      </mesh>
    </group>
  );

  return (
    <group position={[0.5, 0, -32]}>
      {/* ── TOWERING TERRACED CLIFF BASE ── */}
      <mesh position={[0, 4.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[30, 10, 16]} />
        <meshStandardMaterial map={tex.mossyStone} roughness={0.96} />
      </mesh>
      <mesh position={[0, 9.8, 0]} receiveShadow>
        <boxGeometry args={[24, 1.4, 13]} />
        <meshStandardMaterial map={tex.grass} roughness={0.96} />
      </mesh>
      <mesh position={[0, 10.6, -1]} castShadow receiveShadow>
        <boxGeometry args={[18, 2.2, 10.5]} />
        <meshStandardMaterial map={tex.ashlarStone} roughness={0.9} />
      </mesh>

      {/* Lush cliffside voxel foliage ledges */}
      {[
        [-11, 9.2, 6.2],
        [-7, 8.6, 7.2],
        [7.5, 8.9, 6.8],
        [11.5, 9.4, 5.8],
        [-13.5, 6.0, 6.5],
        [13.0, 6.2, 6.8],
        [-3.5, 5.2, 8.2],
        [4.5, 5.6, 8.0],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <boxGeometry args={[3.2, 2.1, 2.6]} />
          <meshStandardMaterial map={i % 2 === 0 ? tex.foliage : tex.foliageBright} roughness={0.92} />
        </mesh>
      ))}

      {/* ── ARCHED STONE AQUEDUCT & CASCADING MULTI-TIER WATERFALLS ── */}
      <group position={[0, 4.2, 9.2]}>
        {/* Upper aqueduct bridge deck */}
        <mesh position={[0, 2.6, 0]} castShadow receiveShadow>
          <boxGeometry args={[20, 1.1, 2.6]} />
          <meshStandardMaterial map={tex.ashlarStone} roughness={0.9} />
        </mesh>
        {/* Aqueduct stone piers */}
        {[-8, -4, 0, 4, 8].map((x) => (
          <mesh key={x} position={[x, -0.8, 0]} castShadow>
            <boxGeometry args={[1.4, 6.2, 2.3]} />
            <meshStandardMaterial map={tex.mossyStone} roughness={0.94} />
          </mesh>
        ))}

        {/* Cascading waterfall curtains pouring down into the valley! */}
        <mesh position={[-1.8, 1.2, 1.45]} material={waterfallMat}>
          <planeGeometry args={[2.5, 11.2]} />
        </mesh>
        <mesh position={[1.4, -0.5, 1.55]} material={waterfallMat}>
          <planeGeometry args={[3.2, 9.6]} />
        </mesh>
        <mesh position={[4.2, -1.2, 1.4]} material={waterfallMat}>
          <planeGeometry args={[1.8, 7.6]} />
        </mesh>
      </group>

      {/* ── GRAND CASTLE KEEP & SPIRES ── */}
      <group
        position={[0, 11.5, -1.2]}
        onClick={(e) => {
          e.stopPropagation();
          openPanel('castle');
        }}
      >
        {/* Central sunlit main keep */}
        <mesh position={[0, 4.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[11.2, 8.4, 7.2]} />
          <meshStandardMaterial map={tex.ashlarStone} roughness={0.85} />
        </mesh>
        {/* Keep warm windows */}
        <GlowingWindow position={[-3.2, 4.5, 3.65]} size={[1.1, 1.75]} />
        <GlowingWindow position={[0, 4.8, 3.65]} size={[1.4, 2.1]} />
        <GlowingWindow position={[3.2, 4.5, 3.65]} size={[1.1, 1.75]} />

        {/* Steep central keep teal roof */}
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[0, 8.6 + i * 0.85, 0]} castShadow>
            <boxGeometry args={[11.8 - i * 2.1, 0.95, 7.8 - i * 1.1]} />
            <meshStandardMaterial map={tex.tealRoof} roughness={0.62} metalness={0.2} />
          </mesh>
        ))}

        {/* Tall dramatic spire cluster matching the iconic reference skyline */}
        <CastleSpire pos={[0, 6.2, 0]} height={8.8} radius={1.9} roofHeight={5.6} />
        <CastleSpire pos={[-5.2, 2.2, 1.6]} height={9.2} radius={1.45} roofHeight={4.5} />
        <CastleSpire pos={[5.2, 2.0, 1.6]} height={9.8} radius={1.55} roofHeight={4.8} />
        <CastleSpire pos={[-7.8, 0.2, -1.8]} height={7.6} radius={1.3} roofHeight={3.8} />
        <CastleSpire pos={[7.8, 0.2, -1.8]} height={7.8} radius={1.3} roofHeight={4.0} />
        <CastleSpire pos={[-2.6, 5.2, -2.5]} height={7.8} radius={1.25} roofHeight={4.2} />
        <CastleSpire pos={[2.8, 5.2, -2.5]} height={8.0} radius={1.25} roofHeight={4.2} />
      </group>

      {/* Lower Castle Exhibition Terrace Sign (reachable directly from central plaza!) */}
      <group position={[0, 0.2, 16.5]}>
        <mesh position={[0, 0.1, 0]} receiveShadow>
          <boxGeometry args={[8.4, 0.65, 5.4]} />
          <meshStandardMaterial map={tex.cobble} roughness={0.94} />
        </mesh>
        <VoxelSignpost
          position={[0, 0.35, 1.5]}
          title="CASTLE HALL"
          subtitle="PROJECTS EXHIBITION"
          width={3.1}
          height={0.92}
        />
      </group>
    </group>
  );
}
