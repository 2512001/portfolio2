import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getVoxelTextures } from '../textures/voxelAtlas';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { GlowingWindow, VoxelLantern, VoxelSignpost } from './SharedProps';

// Contains all 4 surrounding village districts:
// 1. Blacksmith Workshop (Technical Skills)
// 2. Grand Library (Education)
// 3. Exhibition Gallery (Certifications)
// 4. Lakeside House (About & Contact + cricket bat on porch + kabaddi court by the river!)
export function VillageDistricts() {
  const tex = useMemo(() => getVoxelTextures(), []);
  const openPanel = usePortfolioStore((s) => s.openPanel);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);
  const emberRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (emberRef.current && !reducedMotion) {
      const pulse = 1.6 + Math.sin(state.clock.elapsedTime * 4.5) * 0.45;
      (emberRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = pulse;
    }
  });

  return (
    <group>
      {/* ── 1. BLACKSMITH WORKSHOP (Skills) ── */}
      <group
        position={[-18.8, 0.1, -4.5]}
        rotation={[0, 0.55, 0]}
        onClick={(e) => {
          e.stopPropagation();
          openPanel('workshop');
        }}
      >
        <mesh position={[0, 0.12, 0]} receiveShadow>
          <boxGeometry args={[9.2, 0.35, 7.6]} />
          <meshStandardMaterial map={tex.cobble} roughness={0.94} />
        </mesh>
        {/* Main stone forge building */}
        <mesh position={[-1.0, 2.3, -1.1]} castShadow receiveShadow>
          <boxGeometry args={[6.2, 4.3, 4.6]} />
          <meshStandardMaterial map={tex.darkStone} roughness={0.95} />
        </mesh>
        {/* Heavy pitched timber roof with overhang */}
        {[0, 1, 2, 3].map((s) => (
          <mesh key={s} position={[-0.2, 4.7 + s * 0.55, -0.5]} castShadow>
            <boxGeometry args={[8.8 - s * 1.45, 0.62, 6.8]} />
            <meshStandardMaterial map={tex.plankDark} roughness={0.88} />
          </mesh>
        ))}
        {/* Chimney stack */}
        <mesh position={[-3.0, 6.2, -2.0]} castShadow>
          <boxGeometry args={[1.3, 3.8, 1.3]} />
          <meshStandardMaterial map={tex.brick} roughness={0.92} />
        </mesh>
        {/* Glowing amber forge hearth */}
        <mesh ref={emberRef} position={[-1.0, 1.2, 1.25]}>
          <boxGeometry args={[2.1, 1.35, 0.55]} />
          <meshStandardMaterial color="#ffb703" emissive="#ff6b00" emissiveIntensity={1.9} roughness={0.3} />
        </mesh>
        <pointLight position={[-1.0, 1.8, 2.2]} color="#ff8c2a" intensity={10} distance={9} decay={2} />
        {/* Iron anvil on front apron */}
        <mesh position={[2.1, 0.68, 1.8]} castShadow>
          <boxGeometry args={[1.1, 0.72, 0.58]} />
          <meshStandardMaterial color="#2f353d" roughness={0.48} metalness={0.78} />
        </mesh>
        <mesh position={[2.1, 1.12, 1.8]} castShadow>
          <boxGeometry args={[1.55, 0.28, 0.68]} />
          <meshStandardMaterial color="#424a54" roughness={0.4} metalness={0.85} />
        </mesh>
        <VoxelLantern position={[3.6, 2.6, 2.5]} scale={0.9} />
        <VoxelSignpost position={[3.4, 0.1, 3.4]} title="WORKSHOP" subtitle="TECHNICAL SKILLS" width={2.6} height={0.8} />
      </group>

      {/* ── 2. GRAND LIBRARY (Education) ── */}
      <group
        position={[-15.5, 0.1, -18.5]}
        rotation={[0, 0.32, 0]}
        onClick={(e) => {
          e.stopPropagation();
          openPanel('library');
        }}
      >
        <mesh position={[0, 1.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[9.0, 2.4, 6.8]} />
          <meshStandardMaterial map={tex.ashlarStone} roughness={0.9} />
        </mesh>
        <mesh position={[0, 4.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[9.2, 3.4, 7.0]} />
          <meshStandardMaterial map={tex.plaster} roughness={0.88} />
        </mesh>
        {/* Tall glowing arched reading windows */}
        <GlowingWindow position={[-2.6, 3.9, 3.55]} size={[1.15, 2.25]} />
        <GlowingWindow position={[0, 4.1, 3.55]} size={[1.35, 2.45]} />
        <GlowingWindow position={[2.6, 3.9, 3.55]} size={[1.15, 2.25]} />
        {/* Teal roof */}
        {[0, 1, 2, 3, 4].map((s) => (
          <mesh key={s} position={[0, 6.1 + s * 0.62, 0]} castShadow>
            <boxGeometry args={[10.4 - s * 1.65, 0.72, 7.8]} />
            <meshStandardMaterial map={tex.tealRoof} roughness={0.66} metalness={0.2} />
          </mesh>
        ))}
        {/* Entry awning & lectern */}
        <mesh position={[0, 0.9, 4.1]} castShadow>
          <boxGeometry args={[2.8, 0.45, 1.2]} />
          <meshStandardMaterial map={tex.cobble} roughness={0.94} />
        </mesh>
        <VoxelLantern position={[-1.9, 2.2, 4.2]} scale={0.85} />
        <VoxelLantern position={[1.9, 2.2, 4.2]} scale={0.85} />
        <VoxelSignpost position={[3.8, 0.0, 4.4]} title="LIBRARY" subtitle="EDUCATION · MCA & BCA" width={2.8} height={0.8} />
      </group>

      {/* ── 3. EXHIBITION GALLERY (Certifications) ── */}
      <group
        position={[16.8, 0.1, -16.8]}
        rotation={[0, -0.45, 0]}
        onClick={(e) => {
          e.stopPropagation();
          openPanel('gallery');
        }}
      >
        <mesh position={[0, 0.3, 0]} receiveShadow>
          <boxGeometry args={[9.4, 0.6, 6.8]} />
          <meshStandardMaterial map={tex.ashlarStone} roughness={0.88} />
        </mesh>
        {/* Pavilion columns */}
        {[
          [-3.8, 2.6],
          [0, 2.6],
          [3.8, 2.6],
          [-3.8, -2.6],
          [3.8, -2.6],
        ].map(([x, z], i) => (
          <mesh key={i} position={[x, 2.4, z]} castShadow>
            <boxGeometry args={[0.68, 3.9, 0.68]} />
            <meshStandardMaterial map={tex.ashlarStone} roughness={0.86} />
          </mesh>
        ))}
        {/* Back gallery wall holding two clean certification plaques */}
        <mesh position={[0, 2.5, -2.7]} castShadow>
          <boxGeometry args={[8.4, 4.1, 0.55]} />
          <meshStandardMaterial map={tex.plaster} roughness={0.88} />
        </mesh>
        {/* Plaque 1: MERN Stack Developer */}
        <mesh position={[-2.0, 2.6, -2.36]}>
          <boxGeometry args={[2.1, 1.45, 0.12]} />
          <meshStandardMaterial color="#1d5f68" emissive="#2dd4bf" emissiveIntensity={0.35} roughness={0.4} />
        </mesh>
        {/* Plaque 2: Node.js Certification */}
        <mesh position={[2.0, 2.6, -2.36]}>
          <boxGeometry args={[2.1, 1.45, 0.12]} />
          <meshStandardMaterial color="#6e4b16" emissive="#f2be4a" emissiveIntensity={0.35} roughness={0.4} />
        </mesh>
        {/* Copper-trimmed skylight roof */}
        {[0, 1, 2].map((s) => (
          <mesh key={s} position={[0, 4.65 + s * 0.58, 0]} castShadow>
            <boxGeometry args={[10.4 - s * 1.9, 0.62, 7.6 - s * 1.2]} />
            <meshStandardMaterial map={tex.tealRoof} roughness={0.62} metalness={0.28} />
          </mesh>
        ))}
        <VoxelLantern position={[-3.2, 2.4, 3.4]} scale={0.86} />
        <VoxelLantern position={[3.2, 2.4, 3.4]} scale={0.86} />
        <VoxelSignpost position={[-3.6, 0.0, 4.4]} title="GALLERY" subtitle="CERTIFICATIONS" width={2.7} height={0.8} />
      </group>

      {/* ── 4. LAKESIDE HOUSE (About & Contact + Cricket Bat + Kabaddi Court!) ── */}
      <group
        position={[-16.5, 0.1, 12.2]}
        rotation={[0, 0.65, 0]}
        onClick={(e) => {
          e.stopPropagation();
          openPanel('lakeside');
        }}
      >
        {/* Cozy stone plinth & timber porch */}
        <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
          <boxGeometry args={[7.4, 0.8, 6.2]} />
          <meshStandardMaterial map={tex.mossyStone} roughness={0.94} />
        </mesh>
        {/* Front wooden porch deck */}
        <mesh position={[0, 0.55, 3.9]} castShadow receiveShadow>
          <boxGeometry args={[7.2, 0.45, 2.2]} />
          <meshStandardMaterial map={tex.plank} roughness={0.88} />
        </mesh>
        {/* Porch posts */}
        {[-3.2, 3.2].map((x) => (
          <mesh key={x} position={[x, 2.1, 4.7]} castShadow>
            <boxGeometry args={[0.28, 2.9, 0.28]} />
            <meshStandardMaterial map={tex.timber} roughness={0.9} />
          </mesh>
        ))}
        {/* Cottage walls */}
        <mesh position={[0, 2.35, 0]} castShadow receiveShadow>
          <boxGeometry args={[7.0, 3.3, 5.4]} />
          <meshStandardMaterial map={tex.plaster} roughness={0.88} />
        </mesh>
        <GlowingWindow position={[-1.9, 2.3, 2.75]} size={[1.1, 1.2]} withFlowerbox />
        <GlowingWindow position={[1.9, 2.3, 2.75]} size={[1.1, 1.2]} withFlowerbox />
        {/* Warm wooden door */}
        <mesh position={[0, 1.85, 2.74]}>
          <boxGeometry args={[1.15, 2.1, 0.12]} />
          <meshStandardMaterial map={tex.doorWood} roughness={0.86} />
        </mesh>
        {/* Pitched roof extending over the porch */}
        {[0, 1, 2, 3].map((s) => (
          <mesh key={s} position={[0, 4.2 + s * 0.58, 0.6]} castShadow>
            <boxGeometry args={[8.4 - s * 1.5, 0.65, 8.2]} />
            <meshStandardMaterial map={tex.tealRoof} roughness={0.68} />
          </mesh>
        ))}
        <VoxelLantern position={[-2.6, 2.85, 4.65]} scale={0.88} />

        {/* Personal Detail: Cricket Bat & Stumps leaning on the porch! */}
        <group position={[2.25, 0.78, 3.75]}>
          {/* Three wooden stumps */}
          {[-0.12, 0, 0.12].map((ox, i) => (
            <mesh key={i} position={[ox, 0.48, -0.15]} castShadow>
              <boxGeometry args={[0.06, 0.96, 0.06]} />
              <meshStandardMaterial color="#e6c48a" roughness={0.8} />
            </mesh>
          ))}
          {/* Cricket bat leaning diagonally */}
          <group position={[0.42, 0.48, 0.05]} rotation={[0.18, -0.2, 0.25]}>
            <mesh position={[0, -0.12, 0]} castShadow>
              <boxGeometry args={[0.18, 0.76, 0.07]} />
              <meshStandardMaterial color="#d9b27c" roughness={0.78} />
            </mesh>
            <mesh position={[0, 0.45, 0]}>
              <boxGeometry args={[0.07, 0.46, 0.07]} />
              <meshStandardMaterial color="#1f2937" roughness={0.7} />
            </mesh>
          </group>
          {/* Small red cricket ball */}
          <mesh position={[0.18, 0.08, 0.24]}>
            <boxGeometry args={[0.14, 0.14, 0.14]} />
            <meshStandardMaterial color="#b91c1c" roughness={0.5} />
          </mesh>
        </group>

        <VoxelSignpost position={[3.9, 0.0, 5.2]} title="LAKESIDE" subtitle="ABOUT & CONTACT" width={2.7} height={0.8} />
      </group>

      {/* Personal Detail: Small Kabaddi Court with crisp chalk lines right by the river! */}
      <mesh position={[-11.8, 0.14, 6.2]} rotation={[-Math.PI / 2, 0, 0.08]} receiveShadow>
        <planeGeometry args={[6.4, 4.0]} />
        <meshStandardMaterial map={tex.kabaddiCourt} roughness={0.96} />
      </mesh>
    </group>
  );
}
