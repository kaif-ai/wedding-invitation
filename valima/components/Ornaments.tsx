import { useId, type ReactNode } from "react";

type LatticeProps = {
  opacity?: number;
  color?: string;
  size?: number;
  className?: string;
};

export function Lattice({ opacity = 0.14, color = "#b8923f", size = 72, className = "" }: LatticeProps) {
  const id = useId().replace(/:/g, "");
  const s = size;
  const c = s / 2;
  const half = s * 0.17;
  const diag = half * Math.SQRT2;

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{ opacity }}
    >
      <defs>
        <pattern id={`khatam-${id}`} width={s} height={s} patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth="0.9">
            <rect x={c - half} y={c - half} width={half * 2} height={half * 2} />
            <polygon points={`${c},${c - diag} ${c + diag},${c} ${c},${c + diag} ${c - diag},${c}`} />
            <line x1={c} y1={0} x2={c} y2={c - diag} />
            <line x1={c} y1={c + diag} x2={c} y2={s} />
            <line x1={0} y1={c} x2={c - diag} y2={c} />
            <line x1={c + diag} y1={c} x2={s} y2={c} />
            <line x1={0} y1={0} x2={c - half} y2={c - half} />
            <line x1={s} y1={0} x2={c + half} y2={c - half} />
            <line x1={0} y1={s} x2={c - half} y2={c + half} />
            <line x1={s} y1={s} x2={c + half} y2={c + half} />
            <circle cx={c} cy={c} r={half * 0.35} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#khatam-${id})`} />
    </svg>
  );
}

export function StarIcon({ className = "", fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
      <rect x="5" y="5" width="14" height="14" fill={fill} />
      <rect x="5" y="5" width="14" height="14" fill={fill} transform="rotate(45 12 12)" />
      <circle cx="12" cy="12" r="2.4" fill="#fbf6ea" opacity="0.85" />
    </svg>
  );
}

export function DiamondIcon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 12" className={className}>
      <path d="M6 0 L12 6 L6 12 L0 6 Z" fill="#b8923f" />
      <path d="M6 3 L9 6 L6 9 L3 6 Z" fill="#fbf6ea" />
    </svg>
  );
}

type CornerKind = "diamond" | "star";

export function Corners({ kind = "diamond", offset = "-5px" }: { kind?: CornerKind; offset?: string }) {
  const Icon = kind === "star" ? StarIcon : DiamondIcon;
  const size = kind === "star" ? "h-4 w-4 text-gold" : "h-3 w-3";
  const positions = [
    { top: offset, left: offset },
    { top: offset, right: offset },
    { bottom: offset, left: offset },
    { bottom: offset, right: offset },
  ];
  return (
    <>
      {positions.map((style, index) => (
        <span key={index} aria-hidden="true" className="pointer-events-none absolute z-10" style={style}>
          <Icon className={size} />
        </span>
      ))}
    </>
  );
}

type PlaqueProps = {
  children: ReactNode;
  tone?: "ivory" | "emerald";
  className?: string;
  innerClassName?: string;
  lattice?: boolean;
  corners?: CornerKind | false;
};

export function Plaque({
  children,
  tone = "ivory",
  className = "",
  innerClassName = "",
  lattice = true,
  corners = "diamond",
}: PlaqueProps) {
  const isIvory = tone === "ivory";
  return (
    <div className={`relative rounded-[10px] bg-foil p-[2.5px] ${className}`}>
      {corners ? <Corners kind={corners} /> : null}
      <div
        className={`relative overflow-hidden rounded-[8px] ${
          isIvory ? "on-ivory bg-ivory-panel text-ink" : "bg-emerald-950/85 text-ivory"
        } ${innerClassName}`}
      >
        {lattice ? <Lattice opacity={isIvory ? 0.06 : 0.1} /> : null}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-[6px] rounded-[5px] border ${
            isIvory ? "border-gold/70" : "border-gold/60"
          }`}
        />
        <div className="relative">{children}</div>
      </div>
    </div>
  );
}
