import { useEffect, useRef } from 'react';

interface LogoFollower3DProps {
  reducedMotion: boolean;
}

export function LogoFollower3D({ reducedMotion }: LogoFollower3DProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const rig = rigRef.current;
    if (!wrapper || !rig || reducedMotion) return;

    let currentRatio = 0;
    let currentShow = 0;
    let animId = 0;

    const animate = (now: number) => {
      animId = requestAnimationFrame(animate);

      const vh = window.innerHeight || 900;
      const vw = window.innerWidth || 1440;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const targetRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      currentRatio += (targetRatio - currentRatio) * 0.08;

      const threshold = vh * 0.36;
      const targetShow = window.scrollY > threshold ? 1 : 0;
      currentShow += (targetShow - currentShow) * 0.08;

      // Gently glides from side to side across the margins as the page scrolls
      const isCompact = vw < 680;
      const size = isCompact ? 46 : 84;
      const edgePad = isCompact ? 12 : 36;
      const travelX = Math.max(0, vw - size - edgePad * 2);

      // Smooth cosine wave: starts on right, glides to left, then back right across the page
      const wave = 0.5 + 0.5 * Math.cos(currentRatio * Math.PI * 3);
      const posX = edgePad + wave * travelX;

      // Gentle vertical position anchored in the viewport with subtle sine float
      const floatY = Math.sin(now * 0.0014) * (isCompact ? 6 : 10);
      const posY = vh * (isCompact ? 0.12 : 0.24) + currentRatio * (vh * (isCompact ? 0.52 : 0.42)) + floatY;

      // 3D rotation synced to scroll progress + horizontal velocity
      const rotY = currentRatio * 720 + Math.sin(now * 0.001) * 16;
      const rotX = Math.cos(currentRatio * Math.PI * 4) * 18;
      const scale = 0.55 + currentShow * 0.45;

      wrapper.style.transform = `translate3d(${posX.toFixed(1)}px, ${posY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      wrapper.style.opacity = (currentShow * (isCompact ? 0.34 : 0.78)).toFixed(3);
      rig.style.transform = `rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg)`;
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div ref={wrapperRef} className="logo-follower-3d" aria-hidden="true">
      <div ref={rigRef} className="logo-follower-rig">
        {/* Back depth slash */}
        <svg viewBox="0 0 64 64" className="follower-layer follower-back">
          <path d="M36 10h6L26 54h-6z" fill="#1530FF" />
        </svg>

        {/* Core interlocking D/U mark */}
        <svg viewBox="0 0 64 64" className="follower-layer follower-mid">
          <path
            d="M17 14h15l10 10v16L32 50H17V14zm6 6v24h7l6-6V26l-6-6h-7z"
            fill="#F4F7FC"
          />
          <path
            d="M27 22h5v16l4 4 4-4V14h5v26l-9 9h-4l-5-5V22z"
            fill="#F4F7FC"
          />
        </svg>

        {/* Front floating brackets */}
        <svg viewBox="0 0 64 64" className="follower-layer follower-front">
          <path d="M12 22L3 32l9 10 3.5-3.5L9.5 32l6-6.5z" fill="#00D4FF" />
          <path d="M52 22l9 10-9 10-3.5-3.5L54.5 32l-6-6.5z" fill="#1530FF" />
        </svg>
      </div>
    </div>
  );
}
