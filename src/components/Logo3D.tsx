interface Logo3DProps {
  pointerX: number;
  pointerY: number;
  scrollP: number;
  introReady: boolean;
  reducedMotion: boolean;
}

export function DevUpMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="brand-svg-mark"
    >
      <path d="M8 32l9-9v5.5L13.5 32 17 35.5V41l-9-9z" fill="#1530FF" />
      <path d="M56 32l-9-9v5.5l3.5 3.5L47 35.5V41l9-9z" fill="#00D4FF" />
      <path
        d="M21 16h11.5c7 0 11.5 4.5 11.5 11.5v9c0 7-4.5 11.5-11.5 11.5H21V16zm6.5 6.5v19h5c3.2 0 4.8-1.6 4.8-5v-9c0-3.4-1.6-5-4.8-5h-5z"
        fill="#F4F7FC"
      />
    </svg>
  );
}

export function Logo3D({
  pointerX,
  pointerY,
  scrollP,
  introReady,
  reducedMotion,
}: Logo3DProps) {
  // Local progress inside cover scene (0..0.22)
  const coverT = Math.min(1, Math.max(0, scrollP / 0.22));
  const rotY = reducedMotion ? 0 : pointerX * 14 - coverT * 26;
  const rotX = reducedMotion ? 0 : -pointerY * 10 + coverT * 14;
  const scale = reducedMotion ? 1 : 1 + coverT * 0.24;
  const translateY = reducedMotion ? 0 : -coverT * 110;
  const layerSpread = reducedMotion ? 1 : 1 + coverT * 1.4;

  return (
    <div
      className={`logo3d-stage${introReady ? ' is-entered' : ''}`}
      style={{
        transform: `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
      }}
      aria-hidden="true"
    >
      <div
        className="logo3d-rig"
        style={{
          transform: `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`,
        }}
      >
        {/* Back depth plane: Cobalt halo + architectural ring */}
        <div
          className="logo3d-plane logo3d-back"
          style={{
            transform: `translateZ(${(-46 * layerSpread).toFixed(1)}px)`,
          }}
        >
          <div className="logo3d-ring" />
          <div className="logo3d-glow" />
        </div>

        {/* Mid depth plane: Official DevUp <DU> Monogram */}
        <div className="logo3d-plane logo3d-mid">
          <svg viewBox="0 0 260 220" className="logo3d-svg">
            <defs>
              <linearGradient id="duCobalt" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1530FF" />
                <stop offset="100%" stopColor="#00D4FF" />
              </linearGradient>
              <linearGradient id="duBeam" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(0, 212, 255, 0)" />
                <stop offset="50%" stopColor="rgba(0, 212, 255, 0.45)" />
                <stop offset="100%" stopColor="rgba(21, 48, 255, 0)" />
              </linearGradient>
            </defs>

            {/* Diagonal slash behind the D/U */}
            <path
              d="M148 34L170 34L112 186L90 186Z"
              fill="url(#duCobalt)"
              opacity="0.95"
            />

            {/* Outer D geometry */}
            <path
              d="M66 34H126L164 72V148L126 186H66V34ZM88 56V164H117L142 139V81L117 56H88Z"
              fill="#F4F7FC"
            />

            {/* Interlocking U geometry */}
            <path
              d="M106 68H128V134L146 152L164 134V34H186V143L155 174H137L106 143V68Z"
              fill="#F4F7FC"
            />

            {/* Animated light sweep */}
            <rect
              x="-40"
              y="0"
              width="340"
              height="220"
              fill="url(#duBeam)"
              className="logo3d-sweep"
            />
          </svg>
        </div>

        {/* Near depth plane: Floating < and > code brackets */}
        <div
          className="logo3d-plane logo3d-front"
          style={{
            transform: `translateZ(${(52 * layerSpread).toFixed(1)}px)`,
          }}
        >
          <svg viewBox="0 0 260 220" className="logo3d-svg">
            <path
              d="M46 74L14 110L46 146L59 133L39 110L59 87Z"
              fill="#00D4FF"
            />
            <path
              d="M214 74L246 110L214 146L201 133L221 110L201 87Z"
              fill="#1530FF"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
