import type { PillarId } from '../data/devupData';

interface CaseVisualProps {
  id: PillarId;
}

export function CaseVisual({ id }: CaseVisualProps) {
  if (id === 'web') {
    return (
      <svg
        viewBox="0 0 600 400"
        className="case-svg"
        role="img"
        aria-label="Representação visual da plataforma web Vértice Tesouraria"
      >
        <rect width="600" height="400" fill="#ECEFF3" />
        <g transform="translate(48, 44)">
          <rect
            width="504"
            height="312"
            rx="12"
            fill="#FFFFFF"
            stroke="#D8DEE6"
            strokeWidth="1.5"
          />
          <line x1="0" y1="44" x2="504" y2="44" stroke="#D8DEE6" strokeWidth="1" />
          <circle cx="24" cy="22" r="5" fill="#D8DEE6" />
          <circle cx="42" cy="22" r="5" fill="#D8DEE6" />
          <circle cx="60" cy="22" r="5" fill="#0047FF" />
          <rect x="28" y="72" width="140" height="14" rx="3" fill="#0F141C" />
          <rect x="28" y="96" width="210" height="8" rx="2" fill="#9AA5B4" />

          <rect x="28" y="128" width="140" height="72" rx="6" fill="#F6F7F9" stroke="#D8DEE6" />
          <rect x="42" y="146" width="58" height="8" rx="2" fill="#9AA5B4" />
          <rect x="42" y="164" width="88" height="16" rx="3" fill="#0F141C" />

          <rect x="182" y="128" width="140" height="72" rx="6" fill="#F6F7F9" stroke="#D8DEE6" />
          <rect x="196" y="146" width="66" height="8" rx="2" fill="#9AA5B4" />
          <rect x="196" y="164" width="96" height="16" rx="3" fill="#0047FF" />

          <rect x="336" y="128" width="140" height="72" rx="6" fill="#F6F7F9" stroke="#D8DEE6" />
          <rect x="350" y="146" width="54" height="8" rx="2" fill="#9AA5B4" />
          <rect x="350" y="164" width="82" height="16" rx="3" fill="#0F141C" />

          <path
            d="M 28 278 L 108 258 L 188 266 L 268 232 L 348 242 L 428 214 L 476 222"
            fill="none"
            stroke="#0047FF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="28" y1="284" x2="476" y2="284" stroke="#D8DEE6" strokeWidth="1" />
        </g>
      </svg>
    );
  }

  if (id === 'mobile') {
    return (
      <svg
        viewBox="0 0 600 400"
        className="case-svg"
        role="img"
        aria-label="Representação visual do aplicativo mobile RotaFácil Logística"
      >
        <rect width="600" height="400" fill="#ECEFF3" />
        <g transform="translate(185, 28)">
          <rect
            width="230"
            height="344"
            rx="28"
            fill="#0F141C"
          />
          <rect
            x="10"
            y="10"
            width="210"
            height="324"
            rx="20"
            fill="#FFFFFF"
          />
          <rect x="82" y="20" width="66" height="6" rx="3" fill="#D8DEE6" />
          <rect x="26" y="48" width="110" height="12" rx="3" fill="#0F141C" />
          <rect x="26" y="68" width="150" height="8" rx="2" fill="#9AA5B4" />

          <rect x="26" y="96" width="178" height="106" rx="10" fill="#F6F7F9" stroke="#D8DEE6" />
          <path
            d="M 46 176 C 78 140, 118 160, 182 118"
            fill="none"
            stroke="#0047FF"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="46" cy="176" r="5" fill="#0F141C" />
          <circle cx="182" cy="118" r="6" fill="#0047FF" />

          <rect x="26" y="218" width="178" height="42" rx="8" fill="#FFFFFF" stroke="#D8DEE6" />
          <rect x="40" y="230" width="90" height="8" rx="2" fill="#0F141C" />
          <rect x="40" y="244" width="62" height="6" rx="2" fill="#9AA5B4" />

          <rect x="26" y="274" width="178" height="38" rx="8" fill="#0047FF" />
          <rect x="74" y="289" width="82" height="8" rx="2" fill="#FFFFFF" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 600 400"
      className="case-svg"
      role="img"
      aria-label="Representação visual da infraestrutura de APIs Núcleo Saúde"
    >
      <rect width="600" height="400" fill="#ECEFF3" />
      <g transform="translate(64, 58)">
        <line x1="110" y1="142" x2="236" y2="68" stroke="#9AA5B4" strokeWidth="2" />
        <line x1="110" y1="142" x2="236" y2="142" stroke="#0047FF" strokeWidth="2.5" />
        <line x1="110" y1="142" x2="236" y2="216" stroke="#9AA5B4" strokeWidth="2" />
        <line x1="364" y1="68" x2="430" y2="142" stroke="#9AA5B4" strokeWidth="2" />
        <line x1="364" y1="142" x2="430" y2="142" stroke="#0047FF" strokeWidth="2.5" />
        <line x1="364" y1="216" x2="430" y2="142" stroke="#9AA5B4" strokeWidth="2" />

        <rect x="16" y="106" width="108" height="72" rx="8" fill="#FFFFFF" stroke="#0F141C" strokeWidth="1.5" />
        <rect x="34" y="128" width="54" height="10" rx="2" fill="#0F141C" />
        <rect x="34" y="146" width="72" height="7" rx="2" fill="#9AA5B4" />

        <rect x="224" y="34" width="144" height="58" rx="8" fill="#FFFFFF" stroke="#D8DEE6" strokeWidth="1.5" />
        <rect x="244" y="52" width="74" height="9" rx="2" fill="#0F141C" />
        <rect x="244" y="68" width="96" height="6" rx="2" fill="#9AA5B4" />

        <rect x="224" y="113" width="144" height="58" rx="8" fill="#FFFFFF" stroke="#0047FF" strokeWidth="2" />
        <rect x="244" y="131" width="84" height="9" rx="2" fill="#0047FF" />
        <rect x="244" y="147" width="100" height="6" rx="2" fill="#4E5866" />

        <rect x="224" y="192" width="144" height="58" rx="8" fill="#FFFFFF" stroke="#D8DEE6" strokeWidth="1.5" />
        <rect x="244" y="210" width="66" height="9" rx="2" fill="#0F141C" />
        <rect x="244" y="226" width="88" height="6" rx="2" fill="#9AA5B4" />

        <rect x="416" y="106" width="64" height="72" rx="8" fill="#0F141C" />
        <circle cx="448" cy="142" r="10" fill="#0047FF" />
      </g>
    </svg>
  );
}
