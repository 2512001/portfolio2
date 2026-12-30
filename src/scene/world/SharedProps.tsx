import { useMemo } from 'react';
import * as THREE from 'three';
import { createSignTexture, getVoxelTextures } from '../textures/voxelAtlas';

export function VoxelLantern({
  position,
  scale = 1,
  lightIntensity = 0,
  lightDistance = 8,
}: {
  position: [number, number, number];
  scale?: number;
  lightIntensity?: number;
  lightDistance?: number;
}) {
  return (
    <group position={position} scale={scale}>
      {/* Iron top cap */}
      <mesh position={[0, 0.24, 0]} castShadow>
        <boxGeometry args={[0.38, 0.1, 0.38]} />
        <meshStandardMaterial color="#2a2623" roughness={0.65} metalness={0.55} />
      </mesh>
      <mesh position={[0, 0.34, 0]}>
        <boxGeometry args={[0.14, 0.16, 0.14]} />
        <meshStandardMaterial color="#3a332d" roughness={0.6} metalness={0.6} />
      </mesh>
      {/* Glowing amber glass core */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.28, 0.38, 0.28]} />
        <meshStandardMaterial
          color="#ffe69a"
          emissive="#ffaa2c"
          emissiveIntensity={2.2}
          roughness={0.2}
        />
      </mesh>
      {/* Iron corner ribs */}
      {[
        [-0.15, -0.15],
        [0.15, -0.15],
        [-0.15, 0.15],
        [0.15, 0.15],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0, z]}>
          <boxGeometry args={[0.045, 0.42, 0.045]} />
          <meshStandardMaterial color="#24201c" roughness={0.7} metalness={0.5} />
        </mesh>
      ))}
      {/* Bottom base */}
      <mesh position={[0, -0.22, 0]}>
        <boxGeometry args={[0.34, 0.08, 0.34]} />
        <meshStandardMaterial color="#2a2623" roughness={0.65} metalness={0.55} />
      </mesh>
      {lightIntensity > 0 && (
        <pointLight color="#ffbe55" intensity={lightIntensity} distance={lightDistance} decay={2} />
      )}
    </group>
  );
}

export function VoxelSignpost({
  position,
  rotation = [0, 0, 0],
  title,
  subtitle,
  width = 2.6,
  height = 0.82,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  title: string;
  subtitle?: string;
  width?: number;
  height?: number;
}) {
  const texture = useMemo(() => createSignTexture(title, subtitle), [title, subtitle]);
  const tex = useMemo(() => getVoxelTextures(), []);

  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 1.0, 0]} castShadow>
        <boxGeometry args={[0.18, 2.0, 0.18]} />
        <meshStandardMaterial map={tex.timber} roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.85, 0.12]} castShadow>
        <boxGeometry args={[width, height, 0.12]} />
        <meshStandardMaterial map={tex.plankDark} roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.85, 0.19]}>
        <planeGeometry args={[width - 0.08, height - 0.08]} />
        <meshStandardMaterial map={texture} roughness={0.65} />
      </mesh>
    </group>
  );
}

export function VoxelFlowerCluster({
  position,
  color = '#d62828',
  stemHeight = 0.36,
}: {
  position: [number, number, number];
  color?: string;
  stemHeight?: number;
}) {
  return (
    <group position={position}>
      <mesh position={[0, stemHeight / 2, 0]}>
        <boxGeometry args={[0.07, stemHeight, 0.07]} />
        <meshStandardMaterial color="#376e2a" roughness={0.9} />
      </mesh>
      <mesh position={[0, stemHeight + 0.08, 0]} castShadow>
        <boxGeometry args={[0.24, 0.16, 0.24]} />
        <meshStandardMaterial color={color} roughness={0.78} />
      </mesh>
      <mesh position={[0, stemHeight + 0.16, 0]}>
        <boxGeometry args={[0.12, 0.08, 0.12]} />
        <meshStandardMaterial color="#ffe066" roughness={0.7} />
      </mesh>
    </group>
  );
}

export function GlowingWindow({
  position,
  rotation = [0, 0, 0],
  size = [1.1, 1.35],
  withFlowerbox = false,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  size?: [number, number];
  withFlowerbox?: boolean;
}) {
  const tex = useMemo(() => getVoxelTextures(), []);
  const [w, h] = size;

  return (
    <group position={position} rotation={rotation}>
      {/* Recessed glowing glass pane */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[w, h, 0.08]} />
        <meshStandardMaterial
          map={tex.windowGlow}
          emissive="#ffae3d"
          emissiveMap={tex.windowGlow}
          emissiveIntensity={1.65}
          roughness={0.28}
        />
      </mesh>
      {/* Timber outer frame */}
      <mesh position={[0, h / 2 + 0.08, 0.07]}>
        <boxGeometry args={[w + 0.28, 0.16, 0.2]} />
        <meshStandardMaterial map={tex.timber} roughness={0.9} />
      </mesh>
      <mesh position={[0, -h / 2 - 0.08, 0.09]}>
        <boxGeometry args={[w + 0.34, 0.14, 0.24]} />
        <meshStandardMaterial map={tex.timber} roughness={0.9} />
      </mesh>
      <mesh position={[-w / 2 - 0.08, 0, 0.06]}>
        <boxGeometry args={[0.16, h + 0.04, 0.18]} />
        <meshStandardMaterial map={tex.timber} roughness={0.9} />
      </mesh>
      <mesh position={[w / 2 + 0.08, 0, 0.06]}>
        <boxGeometry args={[0.16, h + 0.04, 0.18]} />
        <meshStandardMaterial map={tex.timber} roughness={0.9} />
      </mesh>
      {withFlowerbox && (
        <group position={[0, -h / 2 - 0.24, 0.22]}>
          <mesh>
            <boxGeometry args={[w + 0.1, 0.22, 0.28]} />
            <meshStandardMaterial map={tex.plankDark} roughness={0.9} />
          </mesh>
          <mesh position={[-0.28, 0.14, 0]}>
            <boxGeometry args={[0.24, 0.16, 0.22]} />
            <meshStandardMaterial color="#3c7a2f" roughness={0.85} />
          </mesh>
          <mesh position={[0.22, 0.16, 0]}>
            <boxGeometry args={[0.24, 0.18, 0.22]} />
            <meshStandardMaterial color="#4c9134" roughness={0.85} />
          </mesh>
          <mesh position={[-0.1, 0.24, 0.02]}>
            <boxGeometry args={[0.18, 0.14, 0.16]} />
            <meshStandardMaterial color="#e63946" roughness={0.8} />
          </mesh>
          <mesh position={[0.3, 0.25, -0.02]}>
            <boxGeometry args={[0.16, 0.14, 0.16]} />
            <meshStandardMaterial color="#f9c74f" roughness={0.8} />
          </mesh>
        </group>
      )}
    </group>
  );
}

export function HangingVine({
  position,
  length = 2.0,
}: {
  position: [number, number, number];
  length?: number;
}) {
  const blocks = Math.max(2, Math.round(length / 0.42));
  return (
    <group position={position}>
      {Array.from({ length: blocks }).map((_, i) => (
        <mesh
          key={i}
          position={[((i % 2) - 0.5) * 0.08, -i * 0.4, (i % 3 === 0 ? 0.04 : -0.03)]}
        >
          <boxGeometry args={[0.26 - i * 0.015, 0.36, 0.18]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#3f7c2c' : '#539936'} roughness={0.88} />
        </mesh>
      ))}
    </group>
  );
}
