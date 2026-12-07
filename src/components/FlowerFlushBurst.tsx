import React, { useEffect, useState } from 'react';

interface FlowerFlushBurstProps {
  triggerKey: number;
}

interface BloomParticle {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  rotate: number;
  scale: number;
  delay: number;
  duration: number;
  kind: 'white-rose' | 'gold-flower' | 'jasmine' | 'gold-leaf';
}

const BLOOM_BURST: BloomParticle[] = [
  // Left spray
  { id: 1, startX: 50, startY: 54, endX: 14, endY: 28, rotate: -45, scale: 1.15, delay: 0, duration: 2.1, kind: 'white-rose' },
  { id: 2, startX: 50, startY: 54, endX: 8, endY: 44, rotate: -70, scale: 0.95, delay: 0.04, duration: 2.3, kind: 'gold-flower' },
  { id: 3, startX: 50, startY: 54, endX: 20, endY: 64, rotate: -30, scale: 1.0, delay: 0.08, duration: 2.0, kind: 'jasmine' },
  { id: 4, startX: 50, startY: 54, endX: 12, endY: 18, rotate: -60, scale: 0.85, delay: 0.06, duration: 2.4, kind: 'gold-leaf' },
  { id: 5, startX: 50, startY: 54, endX: 26, endY: 36, rotate: -25, scale: 0.9, delay: 0.1, duration: 2.2, kind: 'jasmine' },
  // Top crown spray
  { id: 6, startX: 50, startY: 54, endX: 36, endY: 16, rotate: -18, scale: 1.1, delay: 0.02, duration: 2.2, kind: 'gold-flower' },
  { id: 7, startX: 50, startY: 54, endX: 50, endY: 12, rotate: 8, scale: 1.25, delay: 0, duration: 2.3, kind: 'white-rose' },
  { id: 8, startX: 50, startY: 54, endX: 64, endY: 16, rotate: 24, scale: 1.08, delay: 0.05, duration: 2.1, kind: 'jasmine' },
  { id: 9, startX: 50, startY: 54, endX: 43, endY: 25, rotate: -12, scale: 0.92, delay: 0.09, duration: 2.0, kind: 'gold-leaf' },
  { id: 10, startX: 50, startY: 54, endX: 58, endY: 24, rotate: 18, scale: 0.9, delay: 0.11, duration: 2.2, kind: 'gold-leaf' },
  // Right spray
  { id: 11, startX: 50, startY: 54, endX: 86, endY: 28, rotate: 48, scale: 1.15, delay: 0.02, duration: 2.1, kind: 'white-rose' },
  { id: 12, startX: 50, startY: 54, endX: 91, endY: 45, rotate: 68, scale: 0.96, delay: 0.06, duration: 2.3, kind: 'gold-flower' },
  { id: 13, startX: 50, startY: 54, endX: 80, endY: 64, rotate: 32, scale: 1.02, delay: 0.09, duration: 2.0, kind: 'jasmine' },
  { id: 14, startX: 50, startY: 54, endX: 88, endY: 18, rotate: 55, scale: 0.85, delay: 0.04, duration: 2.4, kind: 'gold-leaf' },
  { id: 15, startX: 50, startY: 54, endX: 74, endY: 36, rotate: 28, scale: 0.92, delay: 0.12, duration: 2.2, kind: 'jasmine' },
  // Lower side accents
  { id: 16, startX: 50, startY: 54, endX: 28, endY: 74, rotate: -40, scale: 0.95, delay: 0.08, duration: 2.2, kind: 'gold-flower' },
  { id: 17, startX: 50, startY: 54, endX: 72, endY: 74, rotate: 42, scale: 0.95, delay: 0.1, duration: 2.2, kind: 'white-rose' },
  { id: 18, startX: 50, startY: 54, endX: 50, endY: 78, rotate: 10, scale: 0.88, delay: 0.12, duration: 2.1, kind: 'jasmine' },
];

function BloomSvg({ kind, id }: { kind: BloomParticle['kind']; id: number }) {
  if (kind === 'white-rose') {
    return (
      <svg width="42" height="42" viewBox="0 0 48 48" fill="none">
        <defs>
          <radialGradient id={`rose-${id}`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="68%" stopColor="#FFF7E6" />
            <stop offset="100%" stopColor="#E6CF96" />
          </radialGradient>
        </defs>
        {/* Outer rose petals */}
        <circle cx="24" cy="14" r="9" fill={`url(#rose-${id})`} stroke="#D4AF37" strokeWidth="0.8" />
        <circle cx="34" cy="21" r="9" fill={`url(#rose-${id})`} stroke="#D4AF37" strokeWidth="0.8" />
        <circle cx="30" cy="32" r="9" fill={`url(#rose-${id})`} stroke="#D4AF37" strokeWidth="0.8" />
        <circle cx="18" cy="32" r="9" fill={`url(#rose-${id})`} stroke="#D4AF37" strokeWidth="0.8" />
        <circle cx="14" cy="21" r="9" fill={`url(#rose-${id})`} stroke="#D4AF37" strokeWidth="0.8" />
        {/* Inner petals & gold center */}
        <circle cx="24" cy="24" r="8.5" fill="#FFFDF8" stroke="#C99E32" strokeWidth="0.9" />
        <path
          d="M20 24 C20 20.5, 28 20.5, 28 24 C28 27, 22 27.5, 21.5 24.5"
          stroke="#C99E32"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <circle cx="24" cy="24" r="2.2" fill="#D4AF37" />
      </svg>
    );
  }

  if (kind === 'gold-flower') {
    return (
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="18"
            cy="9"
            rx="4.3"
            ry="7.5"
            fill="#F6E3A1"
            stroke="#C29329"
            strokeWidth="0.8"
            transform={`rotate(${deg} 18 18)`}
          />
        ))}
        <circle cx="18" cy="18" r="4.2" fill="#FFFFFF" stroke="#B8861E" strokeWidth="1" />
        <circle cx="18" cy="18" r="2" fill="#D4AF37" />
      </svg>
    );
  }

  if (kind === 'jasmine') {
    return (
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            d="M16 4 C19 9, 19.5 13, 16 15.5 C12.5 13, 13 9, 16 4 Z"
            fill="#FFFFFF"
            stroke="#D9BC6B"
            strokeWidth="0.9"
            transform={`rotate(${deg} 16 16)`}
          />
        ))}
        <circle cx="16" cy="16" r="3" fill="#E3BD52" />
      </svg>
    );
  }

  // gold-leaf
  return (
    <svg width="26" height="32" viewBox="0 0 24 32" fill="none">
      <path
        d="M12 2 C19 8.5, 21 19, 12 29.5 C3 19, 5 8.5, 12 2 Z"
        fill="#E5C365"
        stroke="#B38324"
        strokeWidth="0.9"
      />
      <path d="M12 4 L12 30" stroke="#FFF6D6" strokeWidth="0.8" />
    </svg>
  );
}

export const FlowerFlushBurst: React.FC<FlowerFlushBurstProps> = ({ triggerKey }) => {
  const [visibleKey, setVisibleKey] = useState(0);

  useEffect(() => {
    if (triggerKey <= 0) return;
    setVisibleKey(triggerKey);
    const timer = window.setTimeout(() => {
      setVisibleKey(0);
    }, 2600);
    return () => window.clearTimeout(timer);
  }, [triggerKey]);

  if (visibleKey === 0) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 55,
        overflow: 'hidden',
      }}
    >
      {BLOOM_BURST.map((item) => {
        const dx = `${item.endX - item.startX}vw`;
        const dy = `${item.endY - item.startY}vh`;
        return (
          <div
            key={`${visibleKey}-${item.id}`}
            style={
              {
                position: 'absolute',
                left: `${item.startX}vw`,
                top: `${item.startY}vh`,
                '--dx': dx,
                '--dy': dy,
                '--rot': `${item.rotate}deg`,
                '--sc': item.scale,
                animation: `flowerFlushBloom ${item.duration}s cubic-bezier(0.16, 1, 0.3, 1) ${item.delay}s forwards`,
                opacity: 0,
                willChange: 'transform, opacity',
              } as React.CSSProperties
            }
          >
            <BloomSvg kind={item.kind} id={item.id} />
          </div>
        );
      })}
    </div>
  );
};
