import { useId } from "react";
import { valima } from "@/lib/valima";

type MonogramProps = {
  className?: string;
  title?: string;
};

export function Monogram({ className = "", title = `${valima.monogram} monogram` }: MonogramProps) {
  const id = useId().replace(/:/g, "");
  const foil = `foil-${id}`;
  const disc = `disc-${id}`;
  const cardinal = [
    [100, 8],
    [192, 100],
    [100, 192],
    [8, 100],
  ];

  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={title} className={className}>
      <defs>
        <linearGradient id={foil} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8a6520" />
          <stop offset="28%" stopColor="#d8b45e" />
          <stop offset="50%" stopColor="#f3e0a0" />
          <stop offset="72%" stopColor="#c39a43" />
          <stop offset="100%" stopColor="#7c5a1a" />
        </linearGradient>
        <radialGradient id={disc} cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#12503f" />
          <stop offset="60%" stopColor="#0c3b31" />
          <stop offset="100%" stopColor="#06241d" />
        </radialGradient>
      </defs>

      <circle cx="100" cy="100" r="92" fill={`url(#${disc})`} />
      <circle cx="100" cy="100" r="92" fill="none" stroke={`url(#${foil})`} strokeWidth="6" />
      <circle cx="100" cy="100" r="82" fill="none" stroke={`url(#${foil})`} strokeWidth="1" />

      <g fill="none" stroke={`url(#${foil})`} strokeWidth="1.2" opacity="0.9">
        <rect x="47" y="47" width="106" height="106" />
        <rect x="47" y="47" width="106" height="106" transform="rotate(45 100 100)" />
      </g>
      <circle cx="100" cy="100" r="50" fill="none" stroke={`url(#${foil})`} strokeWidth="0.6" opacity="0.6" />

      {cardinal.map(([x, y]) => (
        <path
          key={`${x}-${y}`}
          d={`M${x} ${y - 6} L${x + 6} ${y} L${x} ${y + 6} L${x - 6} ${y} Z`}
          fill={`url(#${foil})`}
          stroke="#06241d"
          strokeWidth="0.8"
        />
      ))}

      <text
        x="100"
        y="101"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#ecd08a"
        style={{ fontFamily: "var(--font-cinzel), serif", fontWeight: 600, fontSize: 54, letterSpacing: "0.04em" }}
      >
        {valima.monogram}
      </text>
    </svg>
  );
}
