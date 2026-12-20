import { useId } from "react";

interface ShapeProps {
  from: string;
  to: string;
  label: string;
  sub?: string;
}

/** Desenho de um booster pack (viewBox 0 0 200 340). Ilustração original, sem logótipos oficiais. */
export function PackShape({ from, to, label, sub = "BOOSTER PACK" }: ShapeProps) {
  const uid = useId().replace(/:/g, "");
  const words = label.split(" ");
  const mid = Math.ceil(words.length / 2);
  const lines = words.length > 1 ? [words.slice(0, mid).join(" "), words.slice(mid).join(" ")] : [label];
  const size = Math.max(...lines.map((l) => l.length)) > 10 ? 15 : 19;

  return (
    <g>
      <defs>
        <linearGradient id={`body${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
        <linearGradient id={`foil${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".75" />
          <stop offset=".5" stopColor="#cbd5e1" stopOpacity=".9" />
          <stop offset="1" stopColor="#94a3b8" stopOpacity=".95" />
        </linearGradient>
        <linearGradient id={`shine${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".38" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`clip${uid}`}>
          <path d="M16 30 L184 30 Q178 170 184 310 L16 310 Q22 170 16 30 Z" />
        </clipPath>
      </defs>

      {/* corpo */}
      <path d="M16 30 L184 30 Q178 170 184 310 L16 310 Q22 170 16 30 Z" fill={`url(#body${uid})`} />
      <g clipPath={`url(#clip${uid})`}>
        {/* padrão subtil de estrelas/pontos */}
        <g fill="#fff" opacity=".13">
          {Array.from({ length: 28 }).map((_, i) => (
            <circle key={i} cx={30 + (i % 4) * 46} cy={52 + Math.floor(i / 4) * 36} r={i % 3 === 0 ? 3 : 1.6} />
          ))}
        </g>
        {/* pokébola */}
        <g transform="translate(100 126)">
          <circle r="54" fill="#0b0f1a" opacity=".28" />
          <circle r="46" fill="none" stroke="#fff" strokeWidth="6" opacity=".95" />
          <path d="M-46 0 A46 46 0 0 1 46 0 Z" fill="#fff" opacity=".22" />
          <line x1="-46" y1="0" x2="46" y2="0" stroke="#fff" strokeWidth="6" opacity=".95" />
          <circle r="15" fill="#0b0f1a" stroke="#fff" strokeWidth="6" />
          <circle r="5" fill="#fff" opacity=".9" />
        </g>
        {/* nome da coleção */}
        <rect x="16" y="206" width="168" height="62" fill="#0b0f1a" opacity=".55" />
        {lines.map((l, i) => (
          <text key={l} x="100" y={lines.length === 1 ? 244 : 232 + i * (size + 3)} textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight={900} fontSize={size} fill="#fff" letterSpacing="1">
            {l.toUpperCase()}
          </text>
        ))}
        <text x="100" y="290" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight={700} fontSize="9.5" fill="#fff" opacity=".85" letterSpacing="3">
          {sub}
        </text>
        {/* brilho diagonal */}
        <polygon points="-10,30 70,30 150,310 70,310" fill={`url(#shine${uid})`} />
      </g>

      {/* selagem serrilhada em cima e em baixo */}
      {[0, 1].map((k) => {
        const y = k === 0 ? 8 : 310;
        return (
          <g key={k}>
            <rect x="12" y={y} width="176" height="22" rx="3" fill={`url(#foil${uid})`} />
            <g stroke="#0b0f1a" strokeOpacity=".28" strokeWidth="1.4">
              {Array.from({ length: 44 }).map((_, i) => (
                <line key={i} x1={16 + i * 4} y1={y + 1} x2={16 + i * 4} y2={y + 21} />
              ))}
            </g>
          </g>
        );
      })}
      <path d="M16 30 L184 30 Q178 170 184 310 L16 310 Q22 170 16 30 Z" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" />
    </g>
  );
}

/** Um pack isolado, pronto a usar em qualquer sítio. */
export default function PackArt({ from, to, label, sub, className }: ShapeProps & { className?: string }) {
  return (
    <svg viewBox="0 0 200 340" className={className} role="img" aria-label={`Booster pack ${label}`}>
      <ellipse cx="100" cy="334" rx="70" ry="5" fill="#000" opacity=".35" />
      <PackShape from={from} to={to} label={label} sub={sub} />
    </svg>
  );
}
