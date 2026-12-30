import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getVoxelTextures } from '../textures/voxelAtlas';
import { createWaterShaderMaterial } from '../shaders/waterShader';
import { usePortfolioStore } from '../../store/usePortfolioStore';

// Terrain, curved turquoise river, submerged pebbles, cobblestone paths,
// instanced voxel pine/oak trees, and layered hazy distant mountain silhouettes.
export function TerrainAndRiver() {
  const tex = useMemo(() => getVoxelTextures(), []);
  const quality = usePortfolioStore((s) => s.quality);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);
  const waterMat = useMemo(() => createWaterShaderMaterial(quality === 'ultra'), [quality]);

  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const canopyRef = useRef<THREE.InstancedMesh>(null);
  const canopyTopRef = useRef<THREE.InstancedMesh>(null);

  useFrame((state) => {
    if (!reducedMotion) {
      waterMat.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  // Deterministic voxel trees framing the valley (kept clear of hero camera line & paths)
  const treePositions = useMemo(() => {
    const spots: Array<[number, number, number, number]> = [
      // Left valley hillside
      [-14, 0, 2, 1.15],
      [-23, 0, 4, 1.25],
      [-26, 0, -10, 1.35],
      [-22, 0, -22, 1.2],
      [-11, 0, -24, 1.05],
      [-8, 0, -26, 1.1],
      [-24, 0, 14, 1.3],
      [-26, 0, 22, 1.2],
      [-13, 0, 21, 1.0],
      // Right valley behind guild & gallery
      [22, 0, 6, 1.35],
      [24, 0, -4, 1.2],
      [24, 0, -15, 1.25],
      [20, 0, -26, 1.35],
      [11, 0, -24, 1.15],
      [15, 0, -26, 1.05],
      [26, 0, 16, 1.2],
      [19, 0, 18, 1.0],
      // Terraced cliff trees flanking castle
      [-13, 8.8, -28, 1.2],
      [-17, 6.2, -29, 1.35],
      [13.5, 9.0, -29, 1.25],
      [17, 6.0, -28, 1.3],
    ];
    return spots;
  }, []);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    treePositions.forEach(([x, y, z, s], i) => {
      dummy.position.set(x, y + 1.45 * s, z);
      dummy.scale.set(0.65 * s, 2.9 * s, 0.65 * s);
      dummy.updateMatrix();
      trunkRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, y + 3.25 * s, z);
      dummy.scale.set(2.55 * s, 1.85 * s, 2.55 * s);
      dummy.updateMatrix();
      canopyRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, y + 4.7 * s, z);
      dummy.scale.set(1.65 * s, 1.45 * s, 1.65 * s);
      dummy.updateMatrix();
      canopyTopRef.current?.setMatrixAt(i, dummy.matrix);
    });
    if (trunkRef.current) trunkRef.current.instanceMatrix.needsUpdate = true;
    if (canopyRef.current) canopyRef.current.instanceMatrix.needsUpdate = true;
    if (canopyTopRef.current) canopyTopRef.current.instanceMatrix.needsUpdate = true;
  }, [treePositions]);

  // Layered misty blue-teal mountain silhouettes behind the castle & horizon
  const mountains = useMemo(
    () => [
      { pos: [-48, 10, -76] as [number, number, number], size: [46, 36, 22] as [number, number, number], color: '#5c7c96' },
      { pos: [-22, 6, -82] as [number, number, number], size: [38, 28, 20] as [number, number, number], color: '#6b8aa3' },
      { pos: [14, 9, -86] as [number, number, number], size: [42, 34, 22] as [number, number, number], color: '#567691' },
      { pos: [48, 14, -74] as [number, number, number], size: [46, 42, 24] as [number, number, number], color: '#4c6d87' },
      { pos: [-68, 12, -48] as [number, number, number], size: [32, 34, 48] as [number, number, number], color: '#48667d' },
      { pos: [66, 12, -46] as [number, number, number], size: [32, 34, 48] as [number, number, number], color: '#456278' },
    ],
    [],
  );

  // Submerged river pebble/rock clusters visible beneath the translucent turquoise water
  const riverRocks: Array<[number, number, number, number]> = [
    [6.8, -1.05, 13.5, 1.3],
    [8.2, -1.0, 15.2, 1.1],
    [5.2, -1.08, 16.5, 1.0],
    [10.2, -0.98, 12.2, 1.4],
    [-2.5, -1.05, 14.8, 1.2],
    [-5.8, -1.0, 13.2, 1.3],
    [11.8, -0.92, 9.5, 1.5],
    [2.1, -1.1, 18.0, 1.0],
    [7.4, -0.95, 18.6, 1.25],
    [13.8, -0.98, 15.0, 1.4],
  ];

  return (
    <group>
      {/* ── MAIN VALLEY GRASS LANDMASS (Split north & south around the flowing river) ── */}
      {/* North/village ground plane supporting plaza, guild, workshop, library, gallery */}
      <mesh position={[0, -0.45, -10.5]} receiveShadow>
        <boxGeometry args={[96, 1.1, 37]} />
        <meshStandardMaterial map={tex.grass} roughness={0.96} />
      </mesh>
      {/* South foreground embankment supporting bridge start & hero poppies */}
      <mesh position={[0, -0.48, 28]} receiveShadow>
        <boxGeometry args={[96, 1.05, 16]} />
        <meshStandardMaterial map={tex.grass} roughness={0.96} />
      </mesh>
      {/* Far west ground extension for lakeside house & kabaddi court */}
      <mesh position={[-22, -0.45, 14]} receiveShadow>
        <boxGeometry args={[28, 1.1, 20]} />
        <meshStandardMaterial map={tex.grass} roughness={0.96} />
      </mesh>
      {/* Far east embankment beyond river bend */}
      <mesh position={[34, -0.45, 14]} receiveShadow>
        <boxGeometry args={[24, 1.1, 20]} />
        <meshStandardMaterial map={tex.grass} roughness={0.96} />
      </mesh>

      {/* ── SUBMERGED PEBBLE RIVERBED & STONES ── */}
      <mesh position={[4, -1.35, 14]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[76, 22]} />
        <meshStandardMaterial map={tex.riverBed} roughness={0.98} />
      </mesh>
      {riverRocks.map(([x, y, z, s], i) => (
        <mesh key={i} position={[x, y, z]} receiveShadow>
          <boxGeometry args={[s * 1.1, s * 0.55, s]} />
          <meshStandardMaterial map={i % 2 === 0 ? tex.mossyStone : tex.darkStone} roughness={0.94} />
        </mesh>
      ))}

      {/* ── CUSTOM GLSL ANIMATED TURQUOISE RIVER SURFACE ── */}
      <mesh position={[6, -0.32, 14.5]} rotation={[-Math.PI / 2, 0, 0]} material={waterMat}>
        <planeGeometry args={[62, 14.8, 36, 14]} />
      </mesh>
      {/* Secondary upper cascade pool feeding the aqueduct waterfalls */}
      <mesh position={[0.5, -0.22, -20.5]} rotation={[-Math.PI / 2, 0, 0]} material={waterMat}>
        <planeGeometry args={[18, 6.2, 24, 12]} />
      </mesh>

      {/* Stepped mossy stone river bank retaining blocks */}
      {[-6, -2, 2, 6, 10, 14, 18].map((x) => (
        <mesh key={x} position={[x, -0.22, 7.6]} castShadow receiveShadow>
          <boxGeometry args={[3.9, 0.72, 1.2]} />
          <meshStandardMaterial map={tex.mossyStone} roughness={0.95} />
        </mesh>
      ))}

      {/* ── COBBLESTONE PATHWAYS CONNECTING ALL 6 LANDMARKS ── */}
      {/* Bridge end → Central Fountain Plaza */}
      <mesh position={[2.1, 0.08, 3.2]} rotation={[0, -0.38, 0]} receiveShadow>
        <boxGeometry args={[3.6, 0.14, 10.5]} />
        <meshStandardMaterial map={tex.cobble} roughness={0.94} />
      </mesh>
      {/* Plaza → Guild front steps */}
      <mesh position={[6.0, 0.08, 1.4]} rotation={[0, 0.25, 0]} receiveShadow>
        <boxGeometry args={[7.2, 0.14, 3.2]} />
        <meshStandardMaterial map={tex.cobble} roughness={0.94} />
      </mesh>
      {/* Plaza → Castle Exhibition Terrace */}
      <mesh position={[0.2, 0.08, -9.8]} receiveShadow>
        <boxGeometry args={[3.4, 0.14, 13.5]} />
        <meshStandardMaterial map={tex.cobble} roughness={0.94} />
      </mesh>
      {/* Plaza → Blacksmith Workshop (west) */}
      <mesh position={[-9.5, 0.08, -3.0]} rotation={[0, -0.14, 0]} receiveShadow>
        <boxGeometry args={[15.5, 0.14, 2.8]} />
        <meshStandardMaterial map={tex.cobble} roughness={0.94} />
      </mesh>
      {/* Plaza → Grand Library (northwest) */}
      <mesh position={[-7.5, 0.08, -9.5]} rotation={[0, 0.68, 0]} receiveShadow>
        <boxGeometry args={[16.5, 0.14, 2.6]} />
        <meshStandardMaterial map={tex.cobble} roughness={0.94} />
      </mesh>
      {/* Plaza → Exhibition Gallery (northeast) */}
      <mesh position={[8.5, 0.08, -9.2]} rotation={[0, -0.68, 0]} receiveShadow>
        <boxGeometry args={[17.5, 0.14, 2.6]} />
        <meshStandardMaterial map={tex.cobble} roughness={0.94} />
      </mesh>
      {/* Plaza → Lakeside House (southwest) */}
      <mesh position={[-6.8, 0.08, 4.4]} rotation={[0, -0.58, 0]} receiveShadow>
        <boxGeometry args={[13.0, 0.14, 2.6]} />
        <meshStandardMaterial map={tex.cobble} roughness={0.94} />
      </mesh>

      {/* ── INSTANCED VOXEL TREES (High FPS low draw calls!) ── */}
      <instancedMesh ref={trunkRef} args={[undefined, undefined, treePositions.length]} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial map={tex.timber} roughness={0.94} />
      </instancedMesh>
      <instancedMesh ref={canopyRef} args={[undefined, undefined, treePositions.length]} castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial map={tex.foliage} roughness={0.92} />
      </instancedMesh>
      <instancedMesh ref={canopyTopRef} args={[undefined, undefined, treePositions.length]} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial map={tex.foliageBright} roughness={0.9} />
      </instancedMesh>

      {/* ── LAYERED STEPPED VOXEL MOUNTAIN SILHOUETTES (cool blue atmospheric haze!) ── */}
      {mountains.map((m, i) => (
        <group key={i} position={m.pos}>
          {/* Broad mountain base tier */}
          <mesh>
            <boxGeometry args={m.size} />
            <meshStandardMaterial color={m.color} roughness={1} fog />
          </mesh>
          {/* Mid stepped ridge */}
          <mesh position={[-m.size[0] * 0.08, m.size[1] * 0.52, -1]}>
            <boxGeometry args={[m.size[0] * 0.68, m.size[1] * 0.42, m.size[2] * 0.78]} />
            <meshStandardMaterial color={m.color} roughness={1} fog />
          </mesh>
          {/* Stepped peak crown */}
          <mesh position={[-m.size[0] * 0.14, m.size[1] * 0.78, -2]}>
            <boxGeometry args={[m.size[0] * 0.36, m.size[1] * 0.28, m.size[2] * 0.56]} />
            <meshStandardMaterial color="#7b99b2" roughness={1} fog />
          </mesh>
          {/* Lush distant tree-line skirt along foot of mountain */}
          <mesh position={[0, -m.size[1] * 0.38, m.size[2] * 0.52]}>
            <boxGeometry args={[m.size[0] * 1.05, 5.5, 4.5]} />
            <meshStandardMaterial color="#2f524c" roughness={1} fog />
          </mesh>
        </group>
      ))}
    </group>
  );
}
