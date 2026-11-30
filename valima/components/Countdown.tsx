"use client";

import { useSyncExternalStore } from "react";
import { valima } from "@/lib/valima";
import { Divider } from "./Divider";
import { Lattice, Plaque } from "./Ornaments";
import { Reveal } from "./Reveal";

const TARGET = new Date(valima.startISO).getTime();

function subscribe(onTick: () => void) {
  const timer = window.setInterval(onTick, 1000);
  return () => window.clearInterval(timer);
}

const getSecondSnapshot = () => Math.floor(Date.now() / 1000);
const getServerSnapshot = () => null;

function breakdown(nowSeconds: number) {
  const remaining = Math.max(0, Math.floor(TARGET / 1000) - nowSeconds);
  return {
    done: remaining === 0,
    values: [
      Math.floor(remaining / 86400),
      Math.floor((remaining % 86400) / 3600),
      Math.floor((remaining % 3600) / 60),
      remaining % 60,
    ],
  };
}

export function Countdown() {
  const now = useSyncExternalStore(subscribe, getSecondSnapshot, getServerSnapshot);
  const state = now === null ? null : breakdown(now);

  return (
    <section
      aria-labelledby="countdown-heading"
      className="relative overflow-hidden bg-emerald-radial px-5 py-20 text-center text-ivory sm:py-24"
    >
      <Lattice opacity={0.14} />
      <div className="relative mx-auto max-w-3xl">
        <Reveal>
          <h2 id="countdown-heading" className="label-caps text-gold-light">
            {valima.countdown.label}
          </h2>
          <p className="mt-3 text-xl text-ivory/85 italic">{valima.dateDisplay}</p>
          <Divider tone="emerald" className="mt-6" />
        </Reveal>

        {state?.done ? (
          <Reveal className="mt-10">
            <p className="font-display text-2xl leading-relaxed text-gold-light sm:text-3xl">{valima.countdown.past}</p>
          </Reveal>
        ) : (
          <Reveal className="mt-10">
            <ul className="grid grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-6" aria-live="off">
              {valima.countdown.units.map((unit, index) => {
                const value = state ? state.values[index] : null;
                return (
                  <li key={unit}>
                    <Plaque tone="emerald" corners="diamond" lattice={false} innerClassName="px-3 py-6">
                      <span className="block font-display text-4xl font-semibold text-gold-light tabular-nums sm:text-5xl">
                        {value === null ? "--" : String(value).padStart(2, "0")}
                      </span>
                      <span className="label-caps mt-2 block text-[0.6875rem] text-ivory/80">{unit}</span>
                    </Plaque>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}
