import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { usePortfolioStore, type EffectiveQuality } from '../store/usePortfolioStore';

const TIERS: EffectiveQuality[] = ['low', 'medium', 'high', 'ultra'];

// Adaptive frame-time monitor for the "Auto" quality preset.
// Tracks rolling frame times after warm-up, steps down one tier on sustained slow frames,
// and restores only after longer stable headroom with a cooldown to prevent thrashing.
export function AutoQualityMonitor() {
  const quality = usePortfolioStore((s) => s.quality);
  const effectiveQuality = usePortfolioStore((s) => s.effectiveQuality);
  const setEffectiveQuality = usePortfolioStore((s) => s.setEffectiveQuality);

  const warmupRef = useRef(0);
  const accumTimeRef = useRef(0);
  const accumFramesRef = useRef(0);
  const cooldownRef = useRef(0);
  const fastStreakRef = useRef(0);
  const slowStreakRef = useRef(0);

  useFrame((_, delta) => {
    if (quality !== 'auto') return;
    if (typeof document !== 'undefined' && document.hidden) return;

    const dt = Math.min(delta, 0.25);
    if (warmupRef.current < 2.2) {
      warmupRef.current += dt;
      return;
    }

    if (cooldownRef.current > 0) {
      cooldownRef.current -= dt;
      return;
    }

    accumTimeRef.current += dt;
    accumFramesRef.current += 1;

    if (accumTimeRef.current < 2.0) return;

    const avgMs = (accumTimeRef.current / Math.max(1, accumFramesRef.current)) * 1000;
    accumTimeRef.current = 0;
    accumFramesRef.current = 0;

    const idx = TIERS.indexOf(effectiveQuality);

    if (avgMs > 38) {
      slowStreakRef.current += 1;
      fastStreakRef.current = 0;
      if (slowStreakRef.current >= 1 && idx > 0) {
        setEffectiveQuality(TIERS[idx - 1]);
        slowStreakRef.current = 0;
        cooldownRef.current = 6.0;
      }
    } else if (avgMs < 14.5) {
      fastStreakRef.current += 1;
      slowStreakRef.current = 0;
      if (fastStreakRef.current >= 4 && idx < TIERS.length - 1) {
        setEffectiveQuality(TIERS[idx + 1]);
        fastStreakRef.current = 0;
        cooldownRef.current = 8.0;
      }
    } else {
      slowStreakRef.current = 0;
      fastStreakRef.current = 0;
    }
  });

  return null;
}
