"use client";

import { motion, useReducedMotion } from "framer-motion";

type DividerProps = {
  className?: string;
  tone?: "ivory" | "emerald";
};

export function Divider({ className = "", tone = "ivory" }: DividerProps) {
  const reduce = useReducedMotion();
  const centerFill = tone === "ivory" ? "#fbf6ea" : "#0c3b31";

  const line = (origin: "left" | "right") =>
    reduce ? (
      <span className="h-px flex-1 bg-foil" />
    ) : (
      <motion.span
        className="h-px flex-1 bg-foil"
        style={{ originX: origin === "left" ? 1 : 0 }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />
    );

  return (
    <div aria-hidden="true" className={`mx-auto flex w-full max-w-xs items-center gap-2 ${className}`}>
      {line("left")}
      <span className="h-1 w-1 rounded-full bg-gold" />
      <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0">
        <path d="M10 0 L20 10 L10 20 L0 10 Z" fill="#b8923f" />
        <path d="M10 5 L15 10 L10 15 L5 10 Z" fill={centerFill} />
      </svg>
      <span className="h-1 w-1 rounded-full bg-gold" />
      {line("right")}
    </div>
  );
}
