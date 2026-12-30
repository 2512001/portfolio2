import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createSkyDomeMaterial } from '../shaders/skyShader';
import { usePortfolioStore } from '../../store/usePortfolioStore';

// Golden-hour sky dome, drifting voxel clouds, soft sunbeam god rays behind the castle,
// and gently drifting warm amber fireflies / dust motes over the bridge and river.
export function Atmosphere() {
  const skyMat = useMemo(() => createSkyDomeMaterial(), []);
  const cloudGroupRef = useRef<THREE.Group>(null);
  const motesRef = useRef<THREE.Points>(null);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);
  const quality = usePortfolioStore((s) => s.quality);

  const cloudClusters = useMemo(
    () => [
      { pos: [-26, 30, -52] as [number, number, number], scale: [10, 2.2, 5.5] as [number, number, number], color: '#ffe0a8' },
      { pos: [-4, 34, -56] as [number, number, number], scale: [12, 2.4, 6.0] as [number, number, number], color: '#ffd399' },
      { pos: [20, 32, -50] as [number, number, number], scale: [11, 2.1, 5.2] as [number, number, number], color: '#ffdfad' },
      { pos: [42, 28, -46] as [number, number, number], scale: [9, 1.9, 4.8] as [number, number, number], color: '#f7c595' },
      { pos: [-44, 26, -34] as [number, number, number], scale: [10, 2.0, 5.0] as [number, number, number], color: '#ffdba2' },
    ],
    [],
  );

  // Floating golden fireflies / dust motes
  const moteCount = quality === 'low' ? 35 : quality === 'medium' ? 65 : 110;
  const moteGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const positions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      positions[i * 3] = (Math.random() - 0.45) * 34;
      positions[i * 3 + 1] = 0.8 + Math.random() * 8.5;
      positions[i * 3 + 2] = -14 + Math.random() * 38;
    }
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return g;
  }, [moteCount]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (cloudGroupRef.current) {
      cloudGroupRef.current.position.x = Math.sin(t * 0.03) * 4.5;
    }
    if (motesRef.current) {
      motesRef.current.rotation.y += delta * 0.012;
      motesRef.current.position.y = Math.sin(t * 0.7) * 0.25;
    }
  });

  return (
    <group>
      {/* Golden-hour atmospheric sky dome */}
      <mesh material={skyMat} renderOrder={-10}>
        <sphereGeometry args={[140, 32, 20]} />
      </mesh>

      {/* Stylized warm apricot/gold stepped voxel clouds catching sunset light */}
      <group ref={cloudGroupRef}>
        {cloudClusters.map((c, i) => (
          <group key={i} position={c.pos}>
            {/* Underside warm lavender-amber cloud shadow slab */}
            <mesh position={[0, -c.scale[1] * 0.35, 0]}>
              <boxGeometry args={[c.scale[0] * 1.12, c.scale[1] * 0.55, c.scale[2] * 0.92]} />
              <meshStandardMaterial color="#e6a98a" emissive="#c47a68" emissiveIntensity={0.28} roughness={1} />
            </mesh>
            {/* Main glowing golden cloud layer */}
            <mesh>
              <boxGeometry args={c.scale} />
              <meshStandardMaterial
                color={c.color}
                emissive="#ffae57"
                emissiveIntensity={0.42}
                roughness={1}
              />
            </mesh>
            {/* Stepped sunlit crown clusters */}
            <mesh position={[-c.scale[0] * 0.16, c.scale[1] * 0.58, 0.3]}>
              <boxGeometry args={[c.scale[0] * 0.42, c.scale[1] * 0.85, c.scale[2] * 0.72]} />
              <meshStandardMaterial color="#fff3cf" emissive="#ffc870" emissiveIntensity={0.5} roughness={1} />
            </mesh>
            <mesh position={[c.scale[0] * 0.24, c.scale[1] * 0.42, -0.2]}>
              <boxGeometry args={[c.scale[0] * 0.34, c.scale[1] * 0.65, c.scale[2] * 0.62]} />
              <meshStandardMaterial color="#ffe8ba" emissive="#ffba5c" emissiveIntensity={0.45} roughness={1} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Subtle volumetric golden god-ray cones fanning from the setting sun left of the castle */}
      {quality !== 'low' && (
        <group position={[-14, 15, -42]} rotation={[0.15, 0.28, -0.52]}>
          <mesh>
            <coneGeometry args={[14, 48, 12, 1, true]} />
            <meshBasicMaterial
              color="#ffd27d"
              transparent
              opacity={0.055}
              depthWrite={false}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
          <mesh position={[8, -2, 6]} rotation={[0, 0, -0.22]}>
            <coneGeometry args={[10, 44, 12, 1, true]} />
            <meshBasicMaterial
              color="#ffbe5c"
              transparent
              opacity={0.045}
              depthWrite={false}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      )}

      {/* Drifting golden ambient dust motes & fireflies */}
      <points ref={motesRef} geometry={moteGeo}>
        <pointsMaterial
          color="#ffe28c"
          size={quality === 'ultra' ? 0.16 : 0.13}
          transparent
          opacity={0.78}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
