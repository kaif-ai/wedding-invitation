"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { valima } from "@/lib/valima";
import { Divider } from "./Divider";
import { Monogram } from "./Monogram";
import { Lattice, StarIcon } from "./Ornaments";

function capHeight(width: number) {
  return Math.min(width * 0.62, 250);
}

function archPath(w: number, h: number, inset: number, H: number) {
  const W = w - inset * 2;
  const top = inset;
  const sY = inset + H;
  const c = w / 2;
  const L = inset;
  const R = w - inset;
  return [
    `M${L} ${h - inset}`,
    `L${L} ${sY}`,
    `C${L} ${sY - 0.55 * H} ${L + 0.16 * W} ${top + 0.4 * H} ${L + 0.33 * W} ${top + 0.27 * H}`,
    `C${L + 0.43 * W} ${top + 0.2 * H} ${c - 0.035 * W} ${top + 0.12 * H} ${c} ${top}`,
    `C${c + 0.035 * W} ${top + 0.12 * H} ${R - 0.43 * W} ${top + 0.2 * H} ${R - 0.33 * W} ${top + 0.27 * H}`,
    `C${R - 0.16 * W} ${top + 0.4 * H} ${R} ${sY - 0.55 * H} ${R} ${sY}`,
    `L${R} ${h - inset}`,
    "Z",
  ].join(" ");
}

function ArchFrame({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId().replace(/:/g, "");
  const [size, setSize] = useState({ w: 360, h: 680 });

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: Math.round(width), h: Math.round(height) });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const { w, h } = size;
  const H = capHeight(w);
  const outer = archPath(w, h, 1.5, H);
  const inner = archPath(w, h, 9, H - 10);

  return (
    <div ref={ref} className="on-ivory relative w-full" style={{ paddingTop: H * 0.34 }}>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={`hf-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8a6520" />
            <stop offset="28%" stopColor="#d8b45e" />
            <stop offset="50%" stopColor="#f3e0a0" />
            <stop offset="72%" stopColor="#c39a43" />
            <stop offset="100%" stopColor="#7c5a1a" />
          </linearGradient>
          <linearGradient id={`hi-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffaf0" />
            <stop offset="55%" stopColor="#fbf6ea" />
            <stop offset="100%" stopColor="#f1e6cc" />
          </linearGradient>
          <pattern id={`hp-${id}`} width="56" height="56" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="#b8923f" strokeWidth="0.8">
              <rect x="19" y="19" width="18" height="18" />
              <rect x="19" y="19" width="18" height="18" transform="rotate(45 28 28)" />
              <path d="M28 0 V15 M28 41 V56 M0 28 H15 M41 28 H56 M0 0 L19 19 M56 0 L37 19 M0 56 L19 37 M56 56 L37 37" />
            </g>
          </pattern>
        </defs>
        <path d={outer} fill={`url(#hi-${id})`} />
        <path d={outer} fill={`url(#hp-${id})`} opacity="0.06" />
        <path d={outer} fill="none" stroke={`url(#hf-${id})`} strokeWidth="3" />
        <path d={inner} fill="none" stroke="#b8923f" strokeWidth="1" opacity="0.85" />
        <path
          d={`M${w / 2} -10 L${w / 2 + 6} -2 L${w / 2} 6 L${w / 2 - 6} -2 Z`}
          fill={`url(#hf-${id})`}
          stroke="#06241d"
          strokeWidth="0.8"
        />
      </svg>
      <span aria-hidden="true" className="absolute -bottom-2 -left-2 z-10">
        <StarIcon className="h-4 w-4 text-gold" />
      </span>
      <span aria-hidden="true" className="absolute -right-2 -bottom-2 z-10">
        <StarIcon className="h-4 w-4 text-gold" />
      </span>
      <div className="relative px-6 pb-10 sm:px-10 sm:pb-12">{children}</div>
    </div>
  );
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export function Hero() {
  const reduce = useReducedMotion();
  const initial = reduce ? "show" : "hidden";

  return (
    <section
      id="top"
      aria-label={`${valima.event} invitation`}
      className="relative flex min-h-svh items-center justify-center overflow-hidden bg-emerald-radial px-5 pt-14 pb-10"
    >
      <Lattice opacity={0.15} />
      <div className="relative w-full max-w-[26rem] sm:max-w-md">
        <ArchFrame>
          <motion.div
            variants={container}
            initial={initial}
            animate="show"
            className="flex flex-col items-center text-center"
          >
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.86 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Monogram className="h-28 w-28 sm:h-32 sm:w-32" />
            </motion.div>

            <motion.p variants={item} className="label-caps mt-6 text-gold-ink">
              {valima.event}
            </motion.p>

            <motion.div variants={item} className="mt-5 w-full">
              <Divider />
            </motion.div>

            <motion.div variants={item} className="mt-7">
              <p lang="ar" dir="rtl" className="text-[1.9rem] leading-[1.9] text-emerald-900 sm:text-4xl">
                {valima.bismillah.arabic}
              </p>
              <p className="mx-auto mt-3 max-w-[18rem] text-xl leading-relaxed text-muted italic sm:text-[1.375rem]">
                {valima.bismillah.english}
              </p>
            </motion.div>

            <motion.a
              variants={item}
              href="#verse"
              className="mt-9 flex min-h-11 flex-col items-center gap-1 px-4 py-1 text-gold-ink"
            >
              <span className="label-caps text-[0.6875rem]">{valima.nav.scroll}</span>
              <motion.span
                aria-hidden="true"
                animate={reduce ? undefined : { y: [0, 6, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown className="h-5 w-5" strokeWidth={1.5} />
              </motion.span>
            </motion.a>
          </motion.div>
        </ArchFrame>
      </div>
    </section>
  );
}
