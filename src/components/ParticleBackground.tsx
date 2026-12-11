import { useEffect, useRef } from 'react';

interface ParticleBackgroundProps {
  reducedMotion: boolean;
}

export default function ParticleBackground({ reducedMotion }: ParticleBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let mouseX = -9999;
    let mouseY = -9999;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = Math.min(36, Math.max(18, Math.floor(width / 46)));
    const points = Array.from({ length: count }, (_, i) => ({
      x: ((i * 197) % Math.max(width, 1)),
      y: ((i * 313) % Math.max(height, 1)),
      vx: ((i % 2 === 0 ? 1 : -1) * (0.14 + (i % 4) * 0.05)),
      vy: ((i % 3 === 0 ? 1 : -1) * (0.12 + (i % 3) * 0.05)),
      r: 1.2 + (i % 3) * 0.5,
    }));

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        ctx.fillStyle = 'rgba(56, 189, 248, 0.28)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        const dxMouse = p.x - mouseX;
        const dyMouse = p.y - mouseY;
        const distMouse = Math.hypot(dxMouse, dyMouse);
        if (distMouse < 160) {
          ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - distMouse / 160) * 0.22})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouseX, mouseY);
          ctx.stroke();
        }
      }

      if (!reducedMotion) {
        animId = window.setTimeout(() => {
          requestAnimationFrame(drawFrame);
        }, 42);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    drawFrame();

    return () => {
      clearTimeout(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-60"
    />
  );
}
