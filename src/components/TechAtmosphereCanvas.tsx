import { useEffect, useRef } from 'react';

interface TechAtmosphereCanvasProps {
  reducedMotion: boolean;
}

interface PinParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  isCyan: boolean;
  depth: number;
}

export function TechAtmosphereCanvas({ reducedMotion }: TechAtmosphereCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Sparse, calm 1-2px pinpoint particles
    const count = Math.min(72, Math.max(32, Math.floor((width * height) / 28000)));
    const particles: PinParticle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.16,
      vy: (Math.random() - 0.5) * 0.14 - 0.04,
      size: Math.random() > 0.72 ? 1.8 : 1.1,
      alpha: 0.12 + Math.random() * 0.28,
      isCyan: Math.random() > 0.45,
      depth: 0.4 + Math.random() * 0.9,
    }));

    let lastScrollY = window.scrollY;
    let scrollImpulse = 0;
    let mouseX = width * 0.5;
    let mouseY = height * 0.35;
    let smoothMouseX = mouseX;
    let smoothMouseY = mouseY;
    let animId = 0;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollImpulse = Math.max(-18, Math.min(18, scrollImpulse + delta * 0.08));
    };

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const drawFrame = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      const t = now * 0.00035;
      smoothMouseX += (mouseX - smoothMouseX) * 0.04;
      smoothMouseY += (mouseY - smoothMouseY) * 0.04;
      scrollImpulse *= 0.92;

      const scrollRatio = Math.min(
        1,
        window.scrollY / Math.max(1, document.documentElement.scrollHeight - height),
      );

      // Soft ambient radial glows (calm luxury engineering atmosphere)
      const glow1X = width * (0.22 + Math.sin(t) * 0.05) + (smoothMouseX - width * 0.5) * 0.04;
      const glow1Y = height * (0.28 + scrollRatio * 0.25) + (smoothMouseY - height * 0.5) * 0.04;
      const g1 = ctx.createRadialGradient(glow1X, glow1Y, 0, glow1X, glow1Y, width * 0.48);
      g1.addColorStop(0, 'rgba(21, 48, 255, 0.13)');
      g1.addColorStop(0.55, 'rgba(10, 20, 56, 0.06)');
      g1.addColorStop(1, 'rgba(8, 11, 20, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const glow2X = width * (0.78 + Math.cos(t * 0.8) * 0.04);
      const glow2Y = height * (0.68 - scrollRatio * 0.22);
      const g2 = ctx.createRadialGradient(glow2X, glow2Y, 0, glow2X, glow2Y, width * 0.42);
      g2.addColorStop(0, 'rgba(0, 212, 255, 0.075)');
      g2.addColorStop(0.6, 'rgba(10, 20, 56, 0.03)');
      g2.addColorStop(1, 'rgba(8, 11, 20, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural edge circuit hairlines (non-intrusive, outer edges only)
      ctx.strokeStyle = 'rgba(166, 179, 204, 0.055)';
      ctx.lineWidth = 1;
      const leftX = Math.max(24, width * 0.04);
      const rightX = Math.min(width - 24, width * 0.96);

      ctx.beginPath();
      ctx.moveTo(leftX, height * 0.14);
      ctx.lineTo(leftX, height * 0.42);
      ctx.lineTo(leftX + 18, height * 0.46);
      ctx.lineTo(leftX + 18, height * 0.78);
      ctx.moveTo(rightX, height * 0.22);
      ctx.lineTo(rightX, height * 0.54);
      ctx.lineTo(rightX - 18, height * 0.58);
      ctx.lineTo(rightX - 18, height * 0.86);
      ctx.stroke();

      // Subtle edge nodes
      const pulse = 0.28 + 0.18 * Math.sin(t * 4);
      ctx.fillStyle = `rgba(0, 212, 255, ${pulse.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(leftX, height * 0.14, 2, 0, Math.PI * 2);
      ctx.arc(rightX - 18, height * 0.86, 2, 0, Math.PI * 2);
      ctx.fill();

      // Pinpoint particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.x += p.vx * p.depth;
          p.y += p.vy * p.depth - scrollImpulse * 0.16 * p.depth;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        ctx.fillStyle = p.isCyan
          ? `rgba(0, 212, 255, ${p.alpha})`
          : `rgba(120, 155, 255, ${p.alpha})`;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }

      if (!reducedMotion) {
        animId = requestAnimationFrame(drawFrame);
      }
    };

    if (reducedMotion) {
      drawFrame(0);
    } else {
      animId = requestAnimationFrame(drawFrame);
    }

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="tech-atmosphere-canvas" aria-hidden="true" />;
}
