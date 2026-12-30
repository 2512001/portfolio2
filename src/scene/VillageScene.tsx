import React, { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { Link } from 'react-router-dom';
import { usePortfolioStore, type EffectiveQuality } from '../store/usePortfolioStore';
import { ambientAudio } from './audio/ambientAudio';
import { Atmosphere } from './world/Atmosphere';
import { TerrainAndRiver } from './world/TerrainAndRiver';
import { HeroArchAndBridge } from './world/HeroArchAndBridge';
import { EngineeringGuild } from './world/EngineeringGuild';
import { HilltopCastle } from './world/HilltopCastle';
import { CentralPlaza } from './world/CentralPlaza';
import { VillageDistricts } from './world/VillageDistricts';
import { InteractiveVillageProps } from './world/InteractiveVillageProps';
import { AutoQualityMonitor } from './AutoQualityMonitor';
import { PlayerController } from './player/PlayerController';

function getQualityConfig(quality: EffectiveQuality) {
  switch (quality) {
    case 'low':
      return { dpr: [1, 1] as [number, number], shadows: false, shadowMap: 512, exposure: 1.08 };
    case 'medium':
      return { dpr: [1, 1.25] as [number, number], shadows: true, shadowMap: 1024, exposure: 1.1 };
    case 'ultra':
      return { dpr: [1, 2] as [number, number], shadows: true, shadowMap: 2048, exposure: 1.14 };
    case 'high':
    default:
      return { dpr: [1, 1.5] as [number, number], shadows: true, shadowMap: 1024, exposure: 1.14 };
  }
}

class SceneErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            textAlign: 'center',
            background: 'linear-gradient(180deg, #162a3e 0%, #0b1219 100%)',
          }}
        >
          <div className="card" style={{ maxWidth: '460px' }}>
            <h2 style={{ marginTop: 0 }}>3D View Unavailable</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.55 }}>
              WebGL could not initialize on this device or browser. Every project, experience entry, résumé, and API lab feature remains fully accessible in the Recruiter View.
            </p>
            <Link to="/recruiter" className="btn btn-gold">
              Open Recruiter View
            </Link>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function VillageScene({ onReady }: { onReady?: () => void }) {
  const effectiveQuality = usePortfolioStore((s) => s.effectiveQuality);
  const soundEnabled = usePortfolioStore((s) => s.soundEnabled);
  const [contextLost, setContextLost] = useState(false);

  const cfg = getQualityConfig(effectiveQuality);

  useEffect(() => {
    if (soundEnabled) ambientAudio.start();
    else ambientAudio.stop();
    return () => ambientAudio.stop();
  }, [soundEnabled]);

  if (contextLost) {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          background: 'linear-gradient(180deg, #162a3e 0%, #0b1219 100%)',
        }}
      >
        <div className="card" style={{ maxWidth: '440px', textAlign: 'center' }}>
          <h2 style={{ marginTop: 0 }}>WebGL Context Lost</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            The graphics driver reset the 3D canvas. You can reload or continue in the lightweight Recruiter View.
          </p>
          <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center' }}>
            <button type="button" className="btn btn-ghost" onClick={() => setContextLost(false)}>
              Retry 3D
            </button>
            <Link to="/recruiter" className="btn btn-gold">
              Recruiter View
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <SceneErrorBoundary>
      <Canvas
        shadows={cfg.shadows}
        dpr={cfg.dpr}
        camera={{ position: [-1.4, 3.6, 25.0], fov: 48, near: 0.25, far: 220 }}
        gl={{
          antialias: effectiveQuality !== 'low',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: cfg.exposure,
          powerPreference: 'default',
        }}
        onCreated={({ gl }) => {
          onReady?.();
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        {/* Cool golden-hour blue mountain atmospheric haze */}
        <color attach="background" args={['#527391']} />
        <fog attach="fog" args={['#a9a49c', 36, 128]} />

        {/* Balanced Golden-Hour Lighting Rig */}
        <hemisphereLight args={['#a8d0f0', '#384635', 0.85]} />
        <directionalLight
          position={[-22, 20, -28]}
          intensity={2.45}
          color="#ffcf7d"
          castShadow={cfg.shadows}
          shadow-mapSize={[cfg.shadowMap, cfg.shadowMap]}
          shadow-camera-left={-32}
          shadow-camera-right={32}
          shadow-camera-top={32}
          shadow-camera-bottom={-32}
          shadow-camera-near={4}
          shadow-camera-far={95}
          shadow-bias={-0.0005}
        />
        {/* Warm opposite rim fill so shadowed guild facades & teal shingles glow vividly */}
        <directionalLight position={[18, 16, 28]} intensity={1.35} color="#ffe2b0" />
        {/* Cool sky/water bounce fill */}
        <ambientLight intensity={0.42} color="#b4cde6" />

        <Atmosphere />
        <TerrainAndRiver />
        <HeroArchAndBridge />
        <EngineeringGuild />
        <HilltopCastle />
        <CentralPlaza />
        <VillageDistricts />
        <InteractiveVillageProps />
        <AutoQualityMonitor />
        <PlayerController />
      </Canvas>
    </SceneErrorBoundary>
  );
}
