import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface TouchBloom {
  id: number;
  x: number;
  y: number;
  variant: 0 | 1 | 2;
  rotation: number;
  scale: number;
}

const BLOOM_LIFETIME_MS = 2300;

function TouchFlowerSvg({ variant }: { variant: 0 | 1 | 2 }) {
  if (variant === 0) {
    // Soft Blush Rose
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none">
        <g transform="translate(32 32)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-12"
              rx="7.5"
              ry="11"
              transform={`rotate(${deg})`}
              fill="#F5DCE0"
              fillOpacity="0.88"
              stroke="#D48C94"
              strokeWidth="0.9"
            />
          ))}
          {[30, 102, 174, 246, 318].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-6"
              rx="4.8"
              ry="7.2"
              transform={`rotate(${deg})`}
              fill="#E8BFC6"
              fillOpacity="0.9"
            />
          ))}
          <circle cx="0" cy="0" r="3.6" fill="#C5A059" fillOpacity="0.9" />
        </g>
      </svg>
    );
  }

  if (variant === 1) {
    // Highland Wildflower Daisy
    return (
      <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
        <g transform="translate(32 32)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-13"
              rx="3.8"
              ry="10.5"
              transform={`rotate(${deg})`}
              fill="#FFFDF8"
              fillOpacity="0.94"
              stroke="#D48C94"
              strokeOpacity="0.55"
              strokeWidth="0.8"
            />
          ))}
          <circle cx="0" cy="0" r="4.8" fill="#E3B96A" />
          <circle cx="0" cy="0" r="2.2" fill="#FFF7DF" />
        </g>
      </svg>
    );
  }

  // Delicate 5-petal Cherry / Rose-Cloud Blossom
  return (
    <svg viewBox="0 0 64 64" className="h-13 w-13" fill="none">
      <g transform="translate(32 32)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-11"
            rx="6.2"
            ry="10.2"
            transform={`rotate(${deg})`}
            fill="#FCEEEF"
            fillOpacity="0.92"
            stroke="#D48C94"
            strokeWidth="0.95"
          />
        ))}
        <circle cx="0" cy="0" r="3.2" fill="#C5A059" />
      </g>
    </svg>
  );
}

export function BloomingTouchLayer() {
  const [blooms, setBlooms] = useState<TouchBloom[]>([]);
  const nextIdRef = useRef(1);

  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      const id = nextIdRef.current++;
      const bloom: TouchBloom = {
        id,
        x: e.clientX,
        y: e.clientY,
        variant: (id % 3) as 0 | 1 | 2,
        rotation: Math.round(Math.random() * 60 - 30),
        scale: 0.85 + Math.random() * 0.32,
      };

      setBlooms((prev) => [...prev.slice(-11), bloom]);

      window.setTimeout(() => {
        setBlooms((prev) => prev.filter((b) => b.id !== id));
      }, BLOOM_LIFETIME_MS);
    };

    window.addEventListener('pointerdown', handlePointerDown);
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <AnimatePresence>
        {blooms.map((bloom) => (
          <motion.div
            key={bloom.id}
            initial={{
              opacity: 0,
              scale: 0.25,
              rotate: bloom.rotation - 25,
              y: 0,
            }}
            animate={{
              opacity: [0, 0.92, 0.85, 0],
              scale: [0.25, bloom.scale * 1.08, bloom.scale, bloom.scale * 0.95],
              rotate: bloom.rotation + 12,
              y: -26,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: BLOOM_LIFETIME_MS / 1000, ease: 'easeOut' }}
            style={{
              left: bloom.x,
              top: bloom.y,
            }}
            className="fixed -translate-x-1/2 -translate-y-1/2"
          >
            <TouchFlowerSvg variant={bloom.variant} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
