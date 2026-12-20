import { useId } from "react";
import type { Product } from "@/types";
import { PackShape } from "./PackArt";

interface Props {
  art: Product["art"];
  /** 0 = frente, 1 = detalhe, 2 = ambiente. Usado na galeria. */
  view?: number;
  className?: string;
}

/** Ilustração SVG consistente para todos os produtos — sem dependências externas. */
export default function ProductArt({ art, view = 0, className }: Props) {
  const uid = useId().replace(/:/g, "");
  const { variant, from, to, label } = art;
  const g = `g${uid}`;
  const bg = `b${uid}`;
  const rot = view === 1 ? -6 : view === 2 ? 6 : 0;
  const scale = view === 1 ? 1.18 : view === 2 ? 0.88 : 1;

  return (
    <svg viewBox="0 0 400 400" className={className} role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
        <radialGradient id={bg} cx="50%" cy="40%" r="75%">
          <stop offset="0" stopColor={from} stopOpacity=".28" />
          <stop offset="1" stopColor="#0b0f1a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="400" fill="#111726" />
      <rect width="400" height="400" fill={`url(#${bg})`} />
      {art.image && <image href={art.image} x="0" y="0" width="400" height="400" preserveAspectRatio="xMidYMid slice" />}
      {view === 2 && (
        <g opacity=".12" fill="#fff">
          {Array.from({ length: 6 }).map((_, i) => (
            <circle key={i} cx={40 + i * 64} cy={60 + (i % 2) * 280} r={22 - (i % 3) * 4} />
          ))}
        </g>
      )}
      <ellipse cx="200" cy="352" rx={110 * scale} ry="12" fill="#000" opacity=".35" />
      <g transform={`translate(200 200) rotate(${rot}) scale(${scale}) translate(-200 -200)`} style={art.image ? { display: "none" } : undefined}>
        {variant === "box" && <Box g={g} label={label} />}
        {variant === "etb" && <Etb g={g} label={label} />}
        {variant === "bundle" && <Bundle g={g} label={label} />}
        {variant === "tin" && <Tin g={g} label={label} />}
        {variant === "card" && <Card g={g} label={label} />}
        {variant === "sleeves" && <Sleeves g={g} label={label} />}
        {variant === "toploader" && <Toploader g={g} label={label} />}
        {variant === "binder" && <Binder g={g} label={label} />}
      </g>
    </svg>
  );
}

function Ball({ cx, cy, r, color = "#fff" }: { cx: number; cy: number; r: number; color?: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={r / 7} opacity=".9" />
      <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke={color} strokeWidth={r / 7} opacity=".9" />
      <circle cx={cx} cy={cy} r={r / 3.2} fill="#0b0f1a" stroke={color} strokeWidth={r / 7} />
    </g>
  );
}

function Label({ text, x = 200, y, size = 22 }: { text: string; x?: number; y: number; size?: number }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight={900} fontSize={size} fill="#fff" letterSpacing="1.5">
      {text}
    </text>
  );
}

function Box({ g, label }: { g: string; label: string }) {
  return (
    <g>
      <rect x="80" y="110" width="240" height="220" rx="14" fill={`url(#${g})`} />
      <rect x="80" y="110" width="240" height="46" rx="14" fill="#0b0f1a" opacity=".55" />
      <Label text="BOOSTER BOX" y={141} size={18} />
      <Ball cx={200} cy={232} r={42} />
      <Label text={label} y={308} size={label.length > 16 ? 15 : 19} />
      <path d="M80 330 L320 330 L340 310 L340 130 L320 110 Z" fill="#000" opacity=".18" />
      <g opacity=".85">
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={98 + i * 14} y="166" width="8" height="22" rx="2" fill="#fff" opacity=".35" />
        ))}
      </g>
    </g>
  );
}

function Etb({ g, label }: { g: string; label: string }) {
  return (
    <g>
      <rect x="70" y="150" width="260" height="170" rx="12" fill={`url(#${g})`} />
      <rect x="62" y="110" width="276" height="62" rx="12" fill="#0b0f1a" opacity=".85" />
      <rect x="62" y="110" width="276" height="62" rx="12" fill="none" stroke={`url(#${g})`} strokeWidth="3" />
      <Label text="ELITE TRAINER BOX" y={148} size={19} />
      <Ball cx={200} cy={238} r={36} />
      <Label text={label} y={300} size={label.length > 16 ? 14 : 18} />
      <rect x="86" y="188" width="46" height="18" rx="4" fill="#fff" opacity=".3" />
      <rect x="268" y="188" width="46" height="18" rx="4" fill="#fff" opacity=".3" />
    </g>
  );
}

function Bundle({ g, label }: { g: string; label: string }) {
  void g;
  const cols: [string, string][] = [["#fde047", "#ea580c"], ["#38bdf8", "#6366f1"], ["#f472b6", "#7c3aed"]];
  return (
    <g>
      {cols.map(([a, b], i) => (
        <g key={i} transform={`rotate(${(i - 1) * 9} ${130 + i * 70} 300)`}>
          <svg x={62 + i * 76} y={52 + (i % 2) * 12} width="130" height="221" viewBox="0 0 200 340">
            <PackShape from={a} to={b} label={label} />
          </svg>
        </g>
      ))}
    </g>
  );
}

function Tin({ g, label }: { g: string; label: string }) {
  return (
    <g>
      <rect x="82" y="120" width="236" height="210" rx="30" fill={`url(#${g})`} />
      <rect x="82" y="120" width="236" height="210" rx="30" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="4" />
      <rect x="96" y="134" width="208" height="182" rx="22" fill="#0b0f1a" opacity=".25" />
      <Ball cx={200} cy={206} r={44} />
      <Label text={label} y={290} size={label.length > 14 ? 16 : 22} />
      <path d="M100 150 Q160 126 220 150" stroke="#fff" strokeOpacity=".4" strokeWidth="6" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Card({ g, label }: { g: string; label: string }) {
  return (
    <g>
      <rect x="110" y="70" width="180" height="262" rx="14" fill="#f8fafc" />
      <rect x="120" y="80" width="160" height="242" rx="8" fill={`url(#${g})`} />
      <rect x="128" y="90" width="144" height="22" rx="4" fill="#0b0f1a" opacity=".6" />
      <Label text={label} y={106} size={label.length > 12 ? 11 : 13} />
      <rect x="128" y="120" width="144" height="130" rx="6" fill="#0b0f1a" opacity=".25" />
      <Ball cx={200} cy={185} r={34} />
      <rect x="128" y="260" width="144" height="8" rx="3" fill="#fff" opacity=".6" />
      <rect x="128" y="276" width="110" height="8" rx="3" fill="#fff" opacity=".4" />
      <rect x="128" y="292" width="126" height="8" rx="3" fill="#fff" opacity=".4" />
      <path d="M120 80 L280 322" stroke="#fff" strokeOpacity=".12" strokeWidth="40" />
      <g fill="#fff" opacity=".9">
        <path d="M262 76 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 z" />
      </g>
    </g>
  );
}

function Sleeves({ g, label }: { g: string; label: string }) {
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={120 + i * 14} y={90 - i * 8 + 40} width="150" height="210" rx="10" fill={`url(#${g})`} opacity={0.45 + i * 0.25} stroke="#fff" strokeOpacity=".3" strokeWidth="2" />
      ))}
      <rect x="110" y="260" width="180" height="46" rx="10" fill="#0b0f1a" opacity=".85" />
      <Label text={label} y={290} size={20} />
      <Ball cx={205} cy={180} r={30} />
    </g>
  );
}

function Toploader({ g, label }: { g: string; label: string }) {
  return (
    <g>
      <rect x="115" y="75" width="170" height="250" rx="8" fill="#fff" opacity=".12" stroke="#e2e8f0" strokeWidth="4" />
      <rect x="130" y="95" width="140" height="200" rx="6" fill={`url(#${g})`} opacity=".9" />
      <Ball cx={200} cy={190} r={34} />
      <rect x="115" y="75" width="170" height="250" rx="8" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="2" />
      <Label text={label} y={290} size={18} />
      <path d="M130 90 L260 300" stroke="#fff" strokeOpacity=".18" strokeWidth="26" />
    </g>
  );
}

function Binder({ g, label }: { g: string; label: string }) {
  return (
    <g>
      <rect x="95" y="80" width="220" height="250" rx="14" fill={`url(#${g})`} />
      <rect x="95" y="80" width="34" height="250" rx="10" fill="#0b0f1a" opacity=".45" />
      {[110, 170, 230, 290].map((y) => (
        <circle key={y} cx="112" cy={y} r="6" fill="#e2e8f0" />
      ))}
      <Ball cx={228} cy={180} r={42} />
      <Label text={label} x={228} y={274} size={20} />
    </g>
  );
}
