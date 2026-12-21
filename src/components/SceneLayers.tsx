interface SceneVisualProps {
  localP: number;
  pointerX: number;
  pointerY: number;
  reducedMotion: boolean;
}

export function WebSceneLayers({
  localP,
  pointerX,
  pointerY,
  reducedMotion,
}: SceneVisualProps) {
  const px = reducedMotion ? 0 : pointerX;
  const py = reducedMotion ? 0 : pointerY;
  const drift = reducedMotion ? 0 : (localP - 0.5) * 90;

  return (
    <>
      <div
        className="plane z-scene"
        style={{
          transform: `translate3d(${(-px * 10).toFixed(1)}px, ${(drift * 0.25 - py * 8).toFixed(1)}px, 0) scale(1.12)`,
        }}
      >
        <div className="scene-bg scene-bg-web" />
        <div className="tech-grid" />
      </div>

      <div
        className="plane z-mid"
        style={{
          transform: `translate3d(${(px * 22 + (0.5 - localP) * 70).toFixed(1)}px, ${(py * 16 - localP * 40).toFixed(1)}px, 0)`,
        }}
      >
        <div className="iso-stage iso-right">
          <div
            className="iso-card"
            style={{
              transform: `perspective(1200px) rotateY(${(-18 + localP * 12).toFixed(1)}deg) rotateX(${(8 - py * 4).toFixed(1)}deg)`,
            }}
          >
            <div className="iso-topbar">
              <span className="iso-brand">VÉRTICE TESOURARIA</span>
              <span className="iso-metric">68% mais rápido</span>
            </div>
            <svg viewBox="0 0 520 280" className="iso-chart" aria-hidden="true">
              <defs>
                <linearGradient id="webArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1530FF" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#1530FF" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="24" y1="220" x2="496" y2="220" stroke="rgba(166,179,204,0.2)" />
              <line x1="24" y1="150" x2="496" y2="150" stroke="rgba(166,179,204,0.12)" />
              <line x1="24" y1="80" x2="496" y2="80" stroke="rgba(166,179,204,0.12)" />
              <path
                d="M24 200 L110 172 L196 184 L282 118 L368 130 L454 64 L496 72 L496 220 L24 220 Z"
                fill="url(#webArea)"
              />
              <path
                d="M24 200 L110 172 L196 184 L282 118 L368 130 L454 64 L496 72"
                fill="none"
                stroke="#00D4FF"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="282" cy="118" r="6" fill="#00D4FF" />
              <circle cx="454" cy="64" r="7" fill="#F4F7FC" stroke="#1530FF" strokeWidth="3" />
            </svg>
          </div>
        </div>
      </div>

      <div
        className="plane z-near"
        style={{
          transform: `translate3d(${(-px * 38).toFixed(1)}px, ${(-localP * 140 - py * 24).toFixed(1)}px, 0)`,
        }}
      >
        <div className="near-shard near-shard-right" />
      </div>
    </>
  );
}

export function MobileSceneLayers({
  localP,
  pointerX,
  pointerY,
  reducedMotion,
}: SceneVisualProps) {
  const px = reducedMotion ? 0 : pointerX;
  const py = reducedMotion ? 0 : pointerY;
  const routeOffset = reducedMotion ? 0 : Math.max(0, 320 - localP * 320);

  return (
    <>
      <div
        className="plane z-scene"
        style={{
          transform: `translate3d(${(-px * 10).toFixed(1)}px, ${((localP - 0.5) * 40 - py * 8).toFixed(1)}px, 0) scale(1.12)`,
        }}
      >
        <div className="scene-bg scene-bg-mobile" />
        <div className="tech-grid" />
      </div>

      <div
        className="plane z-mid"
        style={{
          transform: `translate3d(${(px * 20).toFixed(1)}px, ${((0.5 - localP) * 55 + py * 14).toFixed(1)}px, 0)`,
        }}
      >
        <div className="iso-stage iso-left">
          <div
            className="phone-3d"
            style={{
              transform: `perspective(1200px) rotateY(${(16 - localP * 12).toFixed(1)}deg) rotateX(${(5 - py * 4).toFixed(1)}deg)`,
            }}
          >
            <div className="phone-screen">
              <div className="phone-head">
                <span>ROTAFÁCIL</span>
                <span>14 MIL / DIA</span>
              </div>
              <svg viewBox="0 0 260 300" className="phone-route" aria-hidden="true">
                <path
                  d="M36 248 C 68 188, 130 210, 140 144 C 150 78, 198 104, 224 44"
                  fill="none"
                  stroke="rgba(166,179,204,0.18)"
                  strokeWidth="4"
                />
                <path
                  d="M36 248 C 68 188, 130 210, 140 144 C 150 78, 198 104, 224 44"
                  fill="none"
                  stroke="#00D4FF"
                  strokeWidth="4"
                  strokeDasharray="320"
                  strokeDashoffset={routeOffset}
                  strokeLinecap="round"
                />
                <circle cx="36" cy="248" r="7" fill="#1530FF" stroke="#F4F7FC" strokeWidth="2.5" />
                <circle cx="224" cy="44" r="8" fill="#00D4FF" />
              </svg>
              <div className="phone-footer">
                <span>Sincronização offline ativa</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="plane z-near"
        style={{
          transform: `translate3d(${(-px * 36).toFixed(1)}px, ${(-localP * 120 - py * 20).toFixed(1)}px, 0)`,
        }}
      >
        <div className="near-shard near-shard-left" />
      </div>
    </>
  );
}

export function ApiSceneLayers({
  localP,
  pointerX,
  pointerY,
  reducedMotion,
}: SceneVisualProps) {
  const px = reducedMotion ? 0 : pointerX;
  const py = reducedMotion ? 0 : pointerY;
  const spread = reducedMotion ? 0 : (localP - 0.5) * 32;

  return (
    <>
      <div
        className="plane z-scene"
        style={{
          transform: `translate3d(${(-px * 10).toFixed(1)}px, ${((localP - 0.5) * 45 - py * 8).toFixed(1)}px, 0) scale(1.12)`,
        }}
      >
        <div className="scene-bg scene-bg-api" />
        <div className="tech-grid" />
      </div>

      <div
        className="plane z-mid"
        style={{
          transform: `translate3d(${(px * 24).toFixed(1)}px, ${(py * 16).toFixed(1)}px, 0)`,
        }}
      >
        <div className="iso-stage iso-right">
          <div
            className="rack-stack"
            style={{
              transform: `perspective(1200px) rotateY(${(-16 + localP * 10).toFixed(1)}deg) rotateX(10deg)`,
            }}
          >
            <div className="rack-blade" style={{ transform: `translateZ(${(-40 - spread).toFixed(1)}px)` }}>
              <span>GATEWAY DE ENTRADA</span>
              <span>4.000 req/s</span>
            </div>
            <div className="rack-blade is-accent">
              <span>NÚCLEO DE EVENTOS</span>
              <span>99,97% uptime</span>
            </div>
            <div className="rack-blade" style={{ transform: `translateZ(${(40 + spread).toFixed(1)}px)` }}>
              <span>REPLICAÇÃO & BACKUP</span>
              <span>Criptografia ponta a ponta</span>
            </div>
          </div>
        </div>
      </div>

      <div
        className="plane z-near"
        style={{
          transform: `translate3d(${(-px * 38).toFixed(1)}px, ${(-localP * 110 - py * 20).toFixed(1)}px, 0)`,
        }}
      >
        <div className="near-shard near-shard-right" />
      </div>
    </>
  );
}
