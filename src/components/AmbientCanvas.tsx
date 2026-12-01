import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  rotation: number;
  rotationSpeed: number;
  kind: 'petal' | 'blossom' | 'glow';
  color: string;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
}

interface AmbientCanvasProps {
  burstKey: number;
}

const PETAL_COLORS = ['#E8C5CA', '#DFABB3', '#F2DCE0', '#E5D4B3', '#F7E9EC'];
const BURST_COLORS = ['#D48C94', '#C5A059', '#E8CDD1', '#E5D4B3', '#B56A73'];

function drawFivePetalBlossom(ctx: CanvasRenderingContext2D, size: number, color: string) {
  ctx.fillStyle = color;
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 5);
    ctx.beginPath();
    ctx.ellipse(0, -size * 0.65, size * 0.36, size * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#C5A059';
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.22, 0, Math.PI * 2);
  ctx.fill();
}

export function AmbientCanvas({ burstKey }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstQueueRef = useRef<BurstParticle[]>([]);

  useEffect(() => {
    if (burstKey === 0) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const originX = width * (0.3 + Math.random() * 0.4);
    const originY = height * (0.28 + Math.random() * 0.25);

    for (let i = 0; i < 36; i++) {
      const angle = (Math.PI * 2 * i) / 36 + (Math.random() - 0.5) * 0.2;
      const speed = 1.4 + Math.random() * 2.8;
      burstQueueRef.current.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.6,
        size: 2.5 + Math.random() * 3.5,
        alpha: 0.9,
        decay: 0.012 + Math.random() * 0.008,
        color: BURST_COLORS[i % BURST_COLORS.length],
      });
    }
  }, [burstKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const particleCount = width < 640 ? 22 : 34;
    const particles: Particle[] = Array.from({ length: particleCount }, (_, idx) => {
      const kind: Particle['kind'] =
        idx % 4 === 0 ? 'blossom' : idx % 4 === 1 ? 'glow' : 'petal';
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.26,
        vy: 0.14 + Math.random() * 0.24,
        size:
          kind === 'blossom'
            ? 5.5 + Math.random() * 3.5
            : kind === 'glow'
              ? 3 + Math.random() * 2.5
              : 4 + Math.random() * 4.5,
        alpha: kind === 'blossom' ? 0.34 + Math.random() * 0.24 : 0.22 + Math.random() * 0.3,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.011,
        kind,
        color: PETAL_COLORS[idx % PETAL_COLORS.length],
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx + Math.sin(p.y * 0.007) * 0.16;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;

        if (p.y > height + 24) {
          p.y = -24;
          p.x = Math.random() * width;
        }
        if (p.x > width + 24) p.x = -24;
        if (p.x < -24) p.x = width + 24;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.kind === 'glow') {
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 2.2);
          grad.addColorStop(0, 'rgba(197, 160, 89, 0.5)');
          grad.addColorStop(1, 'rgba(197, 160, 89, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 2.2, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'blossom') {
          drawFivePetalBlossom(ctx, p.size, p.color);
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.54, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (burstQueueRef.current.length > 0) {
        const remaining: BurstParticle[] = [];
        for (const b of burstQueueRef.current) {
          b.x += b.vx;
          b.y += b.vy;
          b.vy += 0.032;
          b.vx *= 0.985;
          b.alpha -= b.decay;

          if (b.alpha > 0.02) {
            ctx.save();
            ctx.globalAlpha = b.alpha;
            drawFivePetalBlossom(ctx, b.size * 1.15, b.color);
            ctx.restore();
            remaining.push(b);
          }
        }
        burstQueueRef.current = remaining;
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
