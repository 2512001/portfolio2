import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getVoxelTextures, createSignTexture } from '../textures/voxelAtlas';
import { DESTINATION_BY_ID, type GuildStationId } from '../../data/destinations';
import { usePortfolioStore } from '../../store/usePortfolioStore';

function MiniLabel({ text, position, width = 1.6 }: { text: string; position: [number, number, number]; width?: number }) {
  const tex = useMemo(() => createSignTexture(text), [text]);
  return (
    <mesh position={position}>
      <planeGeometry args={[width, width * 0.32]} />
      <meshStandardMaterial map={tex} roughness={0.6} emissive="#f2be4a" emissiveIntensity={0.18} />
    </mesh>
  );
}

// Animated treasure/exhibit chest whose lid rotates smoothly open when active!
function ProjectChest({
  position,
  label,
  projectId,
  accentColor,
}: {
  position: [number, number, number];
  label: string;
  projectId: string;
  accentColor: string;
}) {
  const tex = useMemo(() => getVoxelTextures(), []);
  const lidRef = useRef<THREE.Group>(null);
  const activePanel = usePortfolioStore((s) => s.activePanel);
  const activeProjectId = usePortfolioStore((s) => s.activeProjectId);
  const openPanel = usePortfolioStore((s) => s.openPanel);
  const isOpen = activePanel === 'castle' && activeProjectId === projectId;

  useFrame((_, delta) => {
    if (!lidRef.current) return;
    const target = isOpen ? -1.42 : 0;
    lidRef.current.rotation.x = THREE.MathUtils.lerp(lidRef.current.rotation.x, target, Math.min(delta * 6, 0.25));
  });

  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        openPanel('castle', { projectId, destinationId: 'projects' });
      }}
    >
      {/* Chest stone plinth */}
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.5, 1.2]} />
        <meshStandardMaterial map={tex.ashlarStone} roughness={0.9} />
      </mesh>
      {/* Chest base */}
      <mesh position={[0, 0.85, 0]} castShadow>
        <boxGeometry args={[1.25, 0.72, 0.86]} />
        <meshStandardMaterial map={tex.plankDark} roughness={0.82} />
      </mesh>
      {/* Glowing interior rim visible when open */}
      <mesh position={[0, 1.18, 0]}>
        <boxGeometry args={[1.05, 0.1, 0.68]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={isOpen ? 2.2 : 0.4} />
      </mesh>
      {/* Hinged lid pivoting from rear edge */}
      <group ref={lidRef} position={[0, 1.22, -0.43]}>
        <mesh position={[0, 0.18, 0.43]} castShadow>
          <boxGeometry args={[1.28, 0.36, 0.88]} />
          <meshStandardMaterial map={tex.plank} roughness={0.8} />
        </mesh>
        {/* Gold lock clasp */}
        <mesh position={[0, 0.05, 0.88]}>
          <boxGeometry args={[0.24, 0.26, 0.1]} />
          <meshStandardMaterial color="#f5c654" metalness={0.75} roughness={0.3} />
        </mesh>
      </group>
      <MiniLabel text={label} position={[0, 2.05, 0]} width={1.55} />
    </group>
  );
}

// Original voxel Deepak guide waving gently beside the bridge sign!
function DeepakVoxelGuide() {
  const tex = useMemo(() => getVoxelTextures(), []);
  const armRef = useRef<THREE.Mesh>(null);
  const headRef = useRef<THREE.Mesh>(null);
  const openDestination = usePortfolioStore((s) => s.openDestination);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (armRef.current) {
      armRef.current.rotation.z = -0.55 + Math.sin(t * 2.8) * 0.28;
    }
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.9) * 0.18;
    }
  });

  return (
    <group
      position={[-1.05, 1.15, 16.3]}
      rotation={[0, 0.62, 0]}
      onClick={(e) => {
        e.stopPropagation();
        openDestination('about');
      }}
    >
      {/* Generous invisible click hitbox */}
      <mesh position={[0, 1.1, 0]} visible={false}>
        <boxGeometry args={[1.6, 2.5, 1.6]} />
        <meshBasicMaterial />
      </mesh>
      {/* Boots / Legs */}
      <mesh position={[-0.16, 0.42, 0]} castShadow>
        <boxGeometry args={[0.28, 0.84, 0.28]} />
        <meshStandardMaterial color="#233042" roughness={0.85} />
      </mesh>
      <mesh position={[0.16, 0.42, 0]} castShadow>
        <boxGeometry args={[0.28, 0.84, 0.28]} />
        <meshStandardMaterial color="#233042" roughness={0.85} />
      </mesh>
      {/* Teal & gold developer jacket torso */}
      <mesh position={[0, 1.18, 0]} castShadow>
        <boxGeometry args={[0.64, 0.78, 0.34]} />
        <meshStandardMaterial color="#186f78" roughness={0.78} />
      </mesh>
      {/* Gold scarf / collar trim */}
      <mesh position={[0, 1.54, 0.04]}>
        <boxGeometry args={[0.56, 0.14, 0.38]} />
        <meshStandardMaterial color="#f2bf49" roughness={0.65} />
      </mesh>
      {/* Left arm */}
      <mesh position={[-0.44, 1.16, 0]} castShadow>
        <boxGeometry args={[0.22, 0.72, 0.22]} />
        <meshStandardMaterial color="#145a62" roughness={0.8} />
      </mesh>
      {/* Waving right arm */}
      <mesh ref={armRef} position={[0.48, 1.44, 0]} castShadow>
        <boxGeometry args={[0.22, 0.72, 0.22]} />
        <meshStandardMaterial color="#145a62" roughness={0.8} />
      </mesh>
      {/* Voxel head */}
      <mesh ref={headRef} position={[0, 1.9, 0]} castShadow>
        <boxGeometry args={[0.56, 0.56, 0.56]} />
        <meshStandardMaterial color="#c9936d" roughness={0.78} />
      </mesh>
      {/* Hair cap */}
      <mesh position={[0, 2.18, -0.02]}>
        <boxGeometry args={[0.6, 0.16, 0.6]} />
        <meshStandardMaterial color="#1f1814" roughness={0.92} />
      </mesh>
      {/* Crisp subtle name tag above Deepak */}
      <MiniLabel text="DEEPAK" position={[0, 2.75, 0]} width={1.25} />
      {/* Base lantern stone pad */}
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <boxGeometry args={[1.1, 0.12, 1.1]} />
        <meshStandardMaterial map={tex.cobble} roughness={0.94} />
      </mesh>
    </group>
  );
}

// Five clickable engineering stations arrayed along the Guild porch/interior entry
function GuildStations() {
  const openPanel = usePortfolioStore((s) => s.openPanel);
  const activeGuildStationId = usePortfolioStore((s) => s.activeGuildStationId);

  const stations: Array<{
    id: GuildStationId;
    pos: [number, number, number];
    color: string;
    emissive: string;
    label: string;
  }> = [
    { id: 'rest-rack', pos: [6.4, 0.65, 5.4], color: '#1b3a44', emissive: '#2dd4bf', label: 'REST API' },
    { id: 'db-terminal', pos: [7.6, 0.65, 6.2], color: '#1f2e45', emissive: '#60a5fa', label: 'DB OPT' },
    { id: 'comms-console', pos: [9.8, 0.65, 6.8], color: '#2b3d28', emissive: '#4ade80', label: 'SOCKET' },
    { id: 'security-terminal', pos: [11.0, 0.65, 6.0], color: '#42331c', emissive: '#fbbf24', label: 'JWT' },
    { id: 'cache-equipment', pos: [12.0, 0.65, 5.0], color: '#472128', emissive: '#fb7185', label: 'REDIS' },
  ];

  return (
    <group>
      {stations.map((st) => {
        const active = activeGuildStationId === st.id;
        return (
          <group
            key={st.id}
            position={st.pos}
            rotation={[0, -0.56, 0]}
            onClick={(e) => {
              e.stopPropagation();
              openPanel('guild', { stationId: st.id, destinationId: 'experience' });
            }}
          >
            {/* Pedestal / cabinet */}
            <mesh position={[0, 0.55, 0]} castShadow>
              <boxGeometry args={[0.78, 1.1, 0.56]} />
              <meshStandardMaterial color={st.color} roughness={0.62} metalness={0.35} />
            </mesh>
            {/* Glowing indicator screen */}
            <mesh position={[0, 0.85, 0.3]}>
              <boxGeometry args={[0.56, 0.42, 0.08]} />
              <meshStandardMaterial
                color={st.emissive}
                emissive={st.emissive}
                emissiveIntensity={active ? 2.4 : 1.05}
                roughness={0.25}
              />
            </mesh>
            <MiniLabel text={st.label} position={[0, 1.55, 0]} width={1.05} />
          </group>
        );
      })}
    </group>
  );
}

// Active destination subtle floating amber ring beacon
function ActiveDestinationBeacon() {
  const activeId = usePortfolioStore((s) => s.activeDestinationId);
  const mode = usePortfolioStore((s) => s.mode);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ringRef.current || reducedMotion) return;
    ringRef.current.rotation.z = state.clock.elapsedTime * 1.1;
    ringRef.current.position.y = Math.sin(state.clock.elapsedTime * 2.4) * 0.25;
  });

  if (mode !== 'explore' || !activeId) return null;
  const dest = DESTINATION_BY_ID[activeId];
  if (!dest) return null;

  return (
    <group position={[dest.worldAnchor[0], dest.worldAnchor[1] + 2.8, dest.worldAnchor[2]]}>
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.55, 0.78, 16]} />
        <meshBasicMaterial color="#ffd166" transparent opacity={0.78} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export function InteractiveVillageProps() {
  const tex = useMemo(() => getVoxelTextures(), []);
  const openDestination = usePortfolioStore((s) => s.openDestination);
  const openPanel = usePortfolioStore((s) => s.openPanel);

  return (
    <group>
      {/* 1. Original Voxel Deepak Guide beside the bridge */}
      <DeepakVoxelGuide />

      {/* 3. Three Individually Labeled Castle Project Chests */}
      <ProjectChest position={[-2.2, 0.45, -14.8]} label="01 EVIDENCE" projectId="decentralized-evidence" accentColor="#2dd4bf" />
      <ProjectChest position={[0.5, 0.45, -15.6]} label="02 SOCIAL" projectId="social-media" accentColor="#f5be48" />
      <ProjectChest position={[3.2, 0.45, -14.8]} label="03 CHATBOT" projectId="ai-chatbot" accentColor="#60a5fa" />

      {/* 4. Five Connected Guild Engineering Stations */}
      <GuildStations />

      {/* 5. Grand Library — Two Distinct Clickable Degree Books */}
      <group position={[-13.4, 0.2, -13.6]} rotation={[0, 0.35, 0]}>
        <mesh
          position={[-0.95, 0.85, 0]}
          castShadow
          onClick={(e) => {
            e.stopPropagation();
            openPanel('library', { eduId: 'mca', destinationId: 'education' });
          }}
        >
          <boxGeometry args={[0.92, 0.24, 1.15]} />
          <meshStandardMaterial color="#1d6f79" emissive="#2dd4bf" emissiveIntensity={0.28} roughness={0.65} />
        </mesh>
        <MiniLabel text="MCA" position={[-0.95, 1.5, 0]} width={0.9} />

        <mesh
          position={[0.95, 0.85, 0]}
          castShadow
          onClick={(e) => {
            e.stopPropagation();
            openPanel('library', { eduId: 'bca', destinationId: 'education' });
          }}
        >
          <boxGeometry args={[0.92, 0.24, 1.15]} />
          <meshStandardMaterial color="#8c581e" emissive="#f2be4a" emissiveIntensity={0.28} roughness={0.65} />
        </mesh>
        <MiniLabel text="BCA" position={[0.95, 1.5, 0]} width={0.9} />
      </group>

      {/* 6. Exhibition Gallery — Two Distinct Clickable Certification Stands */}
      <group position={[14.2, 0.2, -12.6]} rotation={[0, -0.45, 0]}>
        <mesh
          position={[-1.2, 1.35, 0]}
          castShadow
          onClick={(e) => {
            e.stopPropagation();
            openPanel('gallery', { certId: 'mern-apna-college', destinationId: 'certifications' });
          }}
        >
          <boxGeometry args={[1.35, 1.0, 0.16]} />
          <meshStandardMaterial color="#196068" emissive="#2dd4bf" emissiveIntensity={0.35} />
        </mesh>
        <MiniLabel text="MERN CERT" position={[-1.2, 2.25, 0]} width={1.3} />

        <mesh
          position={[1.2, 1.35, 0]}
          castShadow
          onClick={(e) => {
            e.stopPropagation();
            openPanel('gallery', { certId: 'node-nimap', destinationId: 'certifications' });
          }}
        >
          <boxGeometry args={[1.35, 1.0, 0.16]} />
          <meshStandardMaterial color="#75501a" emissive="#f2be4a" emissiveIntensity={0.35} />
        </mesh>
        <MiniLabel text="NODE CERT" position={[1.2, 2.25, 0]} width={1.3} />
      </group>

      {/* 8. Lakeside Clickable Mailbox (Contact) */}
      <group
        position={[-12.2, 0.2, 13.4]}
        rotation={[0, 0.65, 0]}
        onClick={(e) => {
          e.stopPropagation();
          openDestination('contact');
        }}
      >
        <mesh position={[0, 0.65, 0]} castShadow>
          <boxGeometry args={[0.18, 1.3, 0.18]} />
          <meshStandardMaterial map={tex.timber} roughness={0.9} />
        </mesh>
        <mesh position={[0, 1.38, 0]} castShadow>
          <boxGeometry args={[0.68, 0.48, 0.95]} />
          <meshStandardMaterial color="#186872" roughness={0.55} metalness={0.3} />
        </mesh>
        {/* Red mailbox flag */}
        <mesh position={[0.38, 1.62, 0.25]}>
          <boxGeometry args={[0.08, 0.42, 0.24]} />
          <meshStandardMaterial color="#e63946" emissive="#e63946" emissiveIntensity={0.35} />
        </mesh>
        <MiniLabel text="MAILBOX" position={[0, 2.18, 0]} width={1.25} />
      </group>

      {/* 9. Central Plaza Résumé Lectern */}
      <group
        position={[2.8, 0.16, -0.4]}
        rotation={[0, -0.45, 0]}
        onClick={(e) => {
          e.stopPropagation();
          openDestination('resume');
        }}
      >
        <mesh position={[0, 0.58, 0]} castShadow>
          <boxGeometry args={[0.62, 1.15, 0.62]} />
          <meshStandardMaterial map={tex.plankDark} roughness={0.85} />
        </mesh>
        <mesh position={[0, 1.24, 0.05]} rotation={[-0.38, 0, 0]} castShadow>
          <boxGeometry args={[1.05, 0.14, 0.78]} />
          <meshStandardMaterial map={tex.plank} roughness={0.8} />
        </mesh>
        {/* Open glowing parchment sheet */}
        <mesh position={[0, 1.34, 0.05]} rotation={[-0.38, 0, 0]}>
          <boxGeometry args={[0.84, 0.05, 0.6]} />
          <meshStandardMaterial color="#f8f2dc" emissive="#f7cf6c" emissiveIntensity={0.32} />
        </mesh>
        <MiniLabel text="RESUME" position={[0, 2.0, 0]} width={1.2} />
      </group>

      <ActiveDestinationBeacon />
    </group>
  );
}
