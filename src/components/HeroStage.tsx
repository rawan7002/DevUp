import { useState } from 'react';
import { PILLARS, type PillarId } from '../data/devupData';

export function HeroStage() {
  const [activeId, setActiveId] = useState<PillarId>('web');
  const active = PILLARS.find((item) => item.id === activeId) ?? PILLARS[0];

  return (
    <div className="hero-stage" aria-label="Explorador de arquitetura DevUp">
      <div className="stage-bar">
        <div className="segmented" role="tablist" aria-label="Especialidades técnicas">
          {PILLARS.map((pillar) => {
            const selected = pillar.id === activeId;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`segmented-item${selected ? ' is-active' : ''}`}
                onClick={() => setActiveId(pillar.id)}
              >
                {pillar.label}
              </button>
            );
          })}
        </div>
        <span className="stage-cycle">{active.cycle}</span>
      </div>

      <div className="stage-body" role="tabpanel">
        <div className="stage-copy">
          <h2>{active.headline}</h2>
          <p>{active.summary}</p>
          <p className="stage-stack">
            <strong>Tecnologias principais:</strong> {active.stack}
          </p>
        </div>

        <div className="stage-layers">
          {active.layers.map((layer) => (
            <div key={layer.name} className="layer-row">
              <span className="layer-name">{layer.name}</span>
              <span className="layer-detail">{layer.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
