import React, { useEffect, useState } from 'react';

interface FallingLeavesProps {
  /** Incremented on card open or scratch reveal to spawn a brief lush shower */
  burstCount?: number;
}

interface LeafSpec {
  id: number;
  leftPct: number;
  size: number;
  durationSec: number;
  delaySec: number;
  variant: 'gold-leaf' | 'white-petal' | 'sparkle';
  path: 'A' | 'B' | 'C';
  opacity: number;
}

const AMBIENT_LEAVES: LeafSpec[] = [
  { id: 1, leftPct: 6, size: 17, durationSec: 11.0, delaySec: -2, variant: 'gold-leaf', path: 'A', opacity: 0.78 },
  { id: 2, leftPct: 16, size: 14, durationSec: 12.6, delaySec: -7, variant: 'white-petal', path: 'B', opacity: 0.86 },
  { id: 3, leftPct: 26, size: 15, durationSec: 10.4, delaySec: -4, variant: 'white-petal', path: 'C', opacity: 0.82 },
  { id: 4, leftPct: 37, size: 13, durationSec: 13.4, delaySec: -9, variant: 'white-petal', path: 'A', opacity: 0.84 },
  { id: 5, leftPct: 48, size: 18, durationSec: 11.5, delaySec: -1, variant: 'gold-leaf', path: 'B', opacity: 0.78 },
  { id: 6, leftPct: 58, size: 10, durationSec: 14.0, delaySec: -5, variant: 'sparkle', path: 'C', opacity: 0.68 },
  { id: 7, leftPct: 67, size: 15, durationSec: 10.8, delaySec: -8, variant: 'white-petal', path: 'A', opacity: 0.88 },
  { id: 8, leftPct: 76, size: 17, durationSec: 12.8, delaySec: -3, variant: 'gold-leaf', path: 'C', opacity: 0.75 },
  { id: 9, leftPct: 85, size: 15, durationSec: 10.2, delaySec: -6, variant: 'gold-leaf', path: 'B', opacity: 0.76 },
  { id: 10, leftPct: 92, size: 15, durationSec: 12.0, delaySec: -10, variant: 'white-petal', path: 'A', opacity: 0.85 },
  { id: 11, leftPct: 22, size: 10, durationSec: 13.8, delaySec: -11, variant: 'sparkle', path: 'B', opacity: 0.64 },
  { id: 12, leftPct: 72, size: 14, durationSec: 12.4, delaySec: -1.5, variant: 'white-petal', path: 'A', opacity: 0.84 },
];

const BURST_LEAVES: LeafSpec[] = [
  { id: 101, leftPct: 12, size: 19, durationSec: 4.8, delaySec: 0, variant: 'gold-leaf', path: 'A', opacity: 0.9 },
  { id: 102, leftPct: 26, size: 16, durationSec: 5.2, delaySec: 0.12, variant: 'white-petal', path: 'B', opacity: 0.92 },
  { id: 103, leftPct: 39, size: 17, durationSec: 5.0, delaySec: 0.2, variant: 'gold-leaf', path: 'C', opacity: 0.88 },
  { id: 104, leftPct: 52, size: 20, durationSec: 5.1, delaySec: 0.08, variant: 'gold-leaf', path: 'B', opacity: 0.9 },
  { id: 105, leftPct: 64, size: 16, durationSec: 5.4, delaySec: 0.25, variant: 'white-petal', path: 'A', opacity: 0.92 },
  { id: 106, leftPct: 77, size: 18, durationSec: 4.9, delaySec: 0.16, variant: 'gold-leaf', path: 'C', opacity: 0.88 },
  { id: 107, leftPct: 88, size: 16, durationSec: 5.3, delaySec: 0.28, variant: 'white-petal', path: 'B', opacity: 0.92 },
];

function LeafShape({
  id,
  size,
  variant,
}: {
  id: number;
  size: number;
  variant: LeafSpec['variant'];
}) {
  if (variant === 'sparkle') {
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, #FFFDF5 0%, #F2D77E 55%, rgba(212,175,55,0) 100%)',
        }}
      />
    );
  }

  if (variant === 'white-petal') {
    const gradId = `wp-grad-${id}`;
    return (
      <svg width={size} height={size * 1.25} viewBox="0 0 24 30" fill="none">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#FFF8E8" />
            <stop offset="100%" stopColor="#EFE1BE" />
          </linearGradient>
        </defs>
        <path
          d="M12 2 C19 7, 22 16, 17 24 C14.5 27.5, 9.5 27.5, 7 24 C2 16, 5 7, 12 2 Z"
          fill={`url(#${gradId})`}
          stroke="#D9BC6B"
          strokeWidth="0.9"
          strokeOpacity="0.65"
        />
        <path d="M12 5 Q12.8 15 12 25" stroke="#E2C779" strokeWidth="0.7" strokeOpacity="0.6" />
      </svg>
    );
  }

  const gradId = `gl-grad-${id}`;
  return (
    <svg width={size} height={size * 1.35} viewBox="0 0 24 32" fill="none">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8E7A6" />
          <stop offset="48%" stopColor="#D7B14A" />
          <stop offset="100%" stopColor="#AE8222" />
        </linearGradient>
      </defs>
      <path
        d="M12 1.5 C19.5 8, 21.5 18.5, 12 29.5 C2.5 18.5, 4.5 8, 12 1.5 Z"
        fill={`url(#${gradId})`}
        stroke="#FFF6D6"
        strokeWidth="0.8"
      />
      <path
        d="M12 4 L12 31 M12 11 L16 8 M12 16 L8 13 M12 21 L16 18"
        stroke="#FFF5CF"
        strokeWidth="0.7"
        strokeOpacity="0.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export const FallingLeaves: React.FC<FallingLeavesProps> = ({ burstCount = 0 }) => {
  const [activeBurstId, setActiveBurstId] = useState<number>(0);

  useEffect(() => {
    if (burstCount <= 0) return;
    setActiveBurstId(burstCount);
    const timer = window.setTimeout(() => {
      setActiveBurstId(0);
    }, 5800);
    return () => window.clearTimeout(timer);
  }, [burstCount]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 45,
        overflow: 'hidden',
      }}
    >
      {AMBIENT_LEAVES.map((leaf) => (
        <div
          key={leaf.id}
          style={{
            position: 'absolute',
            top: '-8%',
            left: `${leaf.leftPct}%`,
            opacity: leaf.opacity,
            animation: `leafFall${leaf.path} ${leaf.durationSec}s linear ${leaf.delaySec}s infinite`,
            willChange: 'transform',
          }}
        >
          <LeafShape id={leaf.id} size={leaf.size} variant={leaf.variant} />
        </div>
      ))}

      {activeBurstId > 0 &&
        BURST_LEAVES.map((leaf) => (
          <div
            key={`burst-${activeBurstId}-${leaf.id}`}
            style={{
              position: 'absolute',
              top: '-10%',
              left: `${leaf.leftPct}%`,
              opacity: leaf.opacity,
              animation: `leafBurst${leaf.path} ${leaf.durationSec}s ease-in ${leaf.delaySec}s forwards`,
              willChange: 'transform, opacity',
            }}
          >
            <LeafShape id={leaf.id} size={leaf.size} variant={leaf.variant} />
          </div>
        ))}
    </div>
  );
};
