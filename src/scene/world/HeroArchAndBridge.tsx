import { useMemo } from 'react';
import { getVoxelTextures } from '../textures/voxelAtlas';
import { HangingVine, VoxelFlowerCluster, VoxelLantern } from './SharedProps';

// Left-edge shaded mossy stone arch framing ONLY the left third (quiet dark background for HTML intro)
// + graceful curved arched timber bridge with warm hanging lanterns leading straight to the Engineering Guild!
export function HeroArchAndBridge() {
  const tex = useMemo(() => getVoxelTextures(), []);

  // Graceful arched timber bridge curving from foreground [x=-0.4, z=21.8] toward guild plaza [x=5.0, z=7.4]
  const bridgeSegments = 20;
  const bridgePath = useMemo(() => {
    const pts: Array<{ x: number; y: number; z: number; yaw: number }> = [];
    for (let i = 0; i <= bridgeSegments; i++) {
      const t = i / bridgeSegments;
      const x = -0.4 + t * 5.4 + Math.sin(t * Math.PI) * 1.1;
      const z = 21.8 - t * 14.4;
      const y = 0.52 + Math.sin(t * Math.PI) * 1.42;
      const nextT = Math.min(1, t + 0.02);
      const nx = -0.4 + nextT * 5.4 + Math.sin(nextT * Math.PI) * 1.1;
      const nz = 21.8 - nextT * 14.4;
      const yaw = Math.atan2(nx - x, nz - z);
      pts.push({ x, y, z, yaw });
    }
    return pts;
  }, []);

  // Stone arch framing strictly the FAR LEFT edge (x from -9.6 curving UP to -3.6 at top-left, never blocking center/right!)
  const archBlocks = useMemo(() => {
    const arr: Array<{ pos: [number, number, number]; rotZ: number; size: [number, number, number] }> = [];
    const steps = 8;
    for (let i = 0; i <= steps; i++) {
      const angle = Math.PI * 0.02 + (i / steps) * Math.PI * 0.44; // Strictly left quadrant!
      const radius = 5.4;
      const x = -3.8 - Math.cos(angle) * radius;
      const y = 1.6 + Math.sin(angle) * radius * 1.08;
      arr.push({
        pos: [x, y, 18.6],
        rotZ: -angle + Math.PI / 2,
        size: [1.35, 1.1, 2.3],
      });
    }
    return arr;
  }, []);

  // Lush overhanging voxel foliage strictly in top-left corner framing the sky
  const canopyBlocks: Array<[number, number, number, number]> = [
    [-8.4, 7.6, 17.8, 1.55],
    [-7.0, 8.2, 17.9, 1.35],
    [-5.6, 8.1, 18.1, 1.25],
    [-4.3, 8.5, 18.2, 1.15],
    [-8.8, 6.2, 18.0, 1.4],
    [-7.3, 6.8, 17.7, 1.2],
    [-5.9, 7.2, 18.2, 1.05],
    [-3.4, 8.9, 18.3, 1.05],
    [-6.6, 8.9, 18.9, 1.35],
  ];

  // Lantern posts rhythm along left side of the curved bridge
  const lanternPosts = [3, 9, 15];

  return (
    <group>
      {/* ── LEFT FOREGROUND SHADED STONE ARCH (quiet left-third framing!) ── */}
      <group>
        {/* Heavy mossy stone pier base on far left */}
        <mesh position={[-9.2, 1.4, 18.8]} castShadow receiveShadow>
          <boxGeometry args={[2.8, 4.2, 3.0]} />
          <meshStandardMaterial map={tex.darkStone} roughness={0.95} />
        </mesh>
        <mesh position={[-7.8, 0.55, 20.4]} castShadow receiveShadow>
          <boxGeometry args={[2.6, 1.3, 1.6]} />
          <meshStandardMaterial map={tex.mossyStone} roughness={0.95} />
        </mesh>
        <mesh position={[-6.2, 0.25, 20.9]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 0.68, 1.4]} />
          <meshStandardMaterial map={tex.mossyStone} roughness={0.95} />
        </mesh>

        {archBlocks.map((b, i) => (
          <mesh key={i} position={b.pos} rotation={[0, 0, b.rotZ]} castShadow receiveShadow>
            <boxGeometry args={b.size} />
            <meshStandardMaterial map={i % 2 === 0 ? tex.darkStone : tex.mossyStone} roughness={0.95} />
          </mesh>
        ))}

        {/* Overhanging voxel tree canopy & bright golden-rim leaves */}
        {canopyBlocks.map(([x, y, z, s], i) => (
          <mesh key={i} position={[x, y, z]} castShadow>
            <boxGeometry args={[s, s, s]} />
            <meshStandardMaterial
              map={i % 3 === 0 ? tex.foliageBright : i % 3 === 1 ? tex.foliage : tex.foliageDark}
              roughness={0.92}
            />
          </mesh>
        ))}

        {/* Hanging voxel vines draped across the left arch */}
        <HangingVine position={[-7.2, 6.4, 19.6]} length={2.5} />
        <HangingVine position={[-5.9, 7.1, 19.6]} length={1.9} />
        <HangingVine position={[-4.5, 7.4, 19.6]} length={1.5} />

        {/* Foreground red poppies & yellow wildflowers */}
        <VoxelFlowerCluster position={[-5.5, 0.6, 20.6]} color="#d9262e" stemHeight={0.44} />
        <VoxelFlowerCluster position={[-4.9, 0.56, 20.4]} color="#e63946" stemHeight={0.34} />
        <VoxelFlowerCluster position={[-6.1, 0.68, 21.1]} color="#c1121f" stemHeight={0.4} />
        <VoxelFlowerCluster position={[-3.9, 0.14, 21.2]} color="#e63946" stemHeight={0.34} />

        <VoxelFlowerCluster position={[3.2, 0.14, 20.8]} color="#f9c74f" stemHeight={0.36} />
        <VoxelFlowerCluster position={[3.8, 0.16, 20.4]} color="#e63946" stemHeight={0.44} />
        <VoxelFlowerCluster position={[4.4, 0.14, 20.9]} color="#f4a261" stemHeight={0.38} />
        <VoxelFlowerCluster position={[2.6, 0.14, 20.3]} color="#ffd166" stemHeight={0.3} />
      </group>

      {/* ── CURVED ARCHED TIMBER BRIDGE ── */}
      <group>
        {bridgePath.map((pt, i) => {
          const bridgeWidth = 3.8;
          return (
            <group key={i} position={[pt.x, pt.y, pt.z]} rotation={[0, pt.yaw, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[bridgeWidth, 0.28, 0.92]} />
                <meshStandardMaterial map={i % 2 === 0 ? tex.plank : tex.plankDark} roughness={0.86} />
              </mesh>
              <mesh position={[-bridgeWidth / 2 - 0.1, -0.14, 0]} castShadow>
                <boxGeometry args={[0.24, 0.56, 0.95]} />
                <meshStandardMaterial map={tex.timber} roughness={0.9} />
              </mesh>
              <mesh position={[bridgeWidth / 2 + 0.1, -0.14, 0]} castShadow>
                <boxGeometry args={[0.24, 0.56, 0.95]} />
                <meshStandardMaterial map={tex.timber} roughness={0.9} />
              </mesh>

              {/* Left & right angled timber railings */}
              <mesh position={[-bridgeWidth / 2 + 0.02, 0.95, 0]} castShadow>
                <boxGeometry args={[0.2, 0.18, 0.94]} />
                <meshStandardMaterial map={tex.plankDark} roughness={0.85} />
              </mesh>
              <mesh position={[bridgeWidth / 2 - 0.02, 0.95, 0]} castShadow>
                <boxGeometry args={[0.2, 0.18, 0.94]} />
                <meshStandardMaterial map={tex.plankDark} roughness={0.85} />
              </mesh>
              <mesh position={[-bridgeWidth / 2 + 0.02, 0.5, 0]}>
                <boxGeometry args={[0.14, 0.12, 0.94]} />
                <meshStandardMaterial map={tex.timber} roughness={0.9} />
              </mesh>
              <mesh position={[bridgeWidth / 2 - 0.02, 0.5, 0]}>
                <boxGeometry args={[0.14, 0.12, 0.94]} />
                <meshStandardMaterial map={tex.timber} roughness={0.9} />
              </mesh>

              {i % 2 === 0 && (
                <>
                  <mesh position={[-bridgeWidth / 2 + 0.02, 0.58, 0]} castShadow>
                    <boxGeometry args={[0.22, 1.15, 0.22]} />
                    <meshStandardMaterial map={tex.timber} roughness={0.9} />
                  </mesh>
                  <mesh position={[bridgeWidth / 2 - 0.02, 0.58, 0]} castShadow>
                    <boxGeometry args={[0.22, 1.15, 0.22]} />
                    <meshStandardMaterial map={tex.timber} roughness={0.9} />
                  </mesh>
                </>
              )}

              {(i === 4 || i === 10 || i === 16) && (
                <>
                  <mesh position={[-bridgeWidth / 2 - 0.15, -1.65, 0]}>
                    <boxGeometry args={[0.45, 3.1, 0.45]} />
                    <meshStandardMaterial map={tex.mossyStone} roughness={0.95} />
                  </mesh>
                  <mesh position={[bridgeWidth / 2 + 0.15, -1.65, 0]}>
                    <boxGeometry args={[0.45, 3.1, 0.45]} />
                    <meshStandardMaterial map={tex.mossyStone} roughness={0.95} />
                  </mesh>
                </>
              )}

              {/* Warm glowing hanging lantern posts along the bridge (emissive core — fast & bright!) */}
              {lanternPosts.includes(i) && (
                <group position={[-bridgeWidth / 2 - 0.05, 0, 0]}>
                  <mesh position={[0, 1.75, 0]} castShadow>
                    <boxGeometry args={[0.22, 3.4, 0.22]} />
                    <meshStandardMaterial map={tex.timber} roughness={0.9} />
                  </mesh>
                  <mesh position={[0.42, 3.18, 0]} castShadow>
                    <boxGeometry args={[1.0, 0.18, 0.18]} />
                    <meshStandardMaterial map={tex.timber} roughness={0.9} />
                  </mesh>
                  <mesh position={[0.28, 2.86, 0]} rotation={[0, 0, 0.78]}>
                    <boxGeometry args={[0.14, 0.65, 0.14]} />
                    <meshStandardMaterial map={tex.timber} roughness={0.9} />
                  </mesh>
                  <VoxelLantern
                    position={[0.72, 2.66, 0]}
                    scale={1.12}
                    lightIntensity={i === 9 ? 14 : 0}
                    lightDistance={13}
                  />
                </group>
              )}

              {/* Matching right-side lantern on middle post */}
              {i === 9 && (
                <group position={[bridgeWidth / 2 + 0.05, 0, 0]}>
                  <mesh position={[0, 1.75, 0]} castShadow>
                    <boxGeometry args={[0.22, 3.4, 0.22]} />
                    <meshStandardMaterial map={tex.timber} roughness={0.9} />
                  </mesh>
                  <mesh position={[-0.4, 3.18, 0]} castShadow>
                    <boxGeometry args={[0.96, 0.18, 0.18]} />
                    <meshStandardMaterial map={tex.timber} roughness={0.9} />
                  </mesh>
                  <VoxelLantern position={[-0.68, 2.66, 0]} scale={1.08} />
                </group>
              )}
            </group>
          );
        })}

        {/* Mossy stone bridge approach pads */}
        <mesh position={[-0.4, 0.2, 22.8]} receiveShadow>
          <boxGeometry args={[5.4, 0.75, 2.8]} />
          <meshStandardMaterial map={tex.cobble} roughness={0.94} />
        </mesh>
        <mesh position={[5.0, 0.25, 6.6]} receiveShadow>
          <boxGeometry args={[7.2, 0.85, 4.2]} />
          <meshStandardMaterial map={tex.cobble} roughness={0.94} />
        </mesh>
      </group>
    </group>
  );
}
