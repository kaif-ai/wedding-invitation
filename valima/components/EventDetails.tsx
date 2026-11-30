"use client";

import { CalendarDays, CalendarPlus, Clock, MapPin, Navigation, Share2 } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { downloadValimaICS } from "@/lib/ics";
import { valima } from "@/lib/valima";
import { Divider } from "./Divider";
import { Lattice, Plaque } from "./Ornaments";
import { Reveal } from "./Reveal";

function DetailRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 text-gold-dark">
        {icon}
      </span>
      <dt className="sr-only">{label}</dt>
      <dd className="text-[1.375rem] leading-snug text-ink sm:text-2xl">{children}</dd>
    </div>
  );
}

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] px-5 font-display text-[0.8125rem] tracking-[0.18em] uppercase transition-colors";

export function EventDetails() {
  const [toast, setToast] = useState("");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const showToast = (message: string) => {
    setToast(message);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(""), 2600);
  };

  const handleShare = async () => {
    const url = window.location.href;
    const shareData = { title: valima.seo.title, text: valima.seo.description, url };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast(valima.details.shareCopied);
    } catch {
      showToast(valima.details.shareFailed);
    }
  };

  return (
    <section
      id="details"
      aria-labelledby="details-heading"
      className="relative overflow-hidden bg-emerald-radial px-5 pt-4 pb-20 text-center sm:pb-24"
    >
      <Lattice opacity={0.12} />
      <div className="relative mx-auto max-w-xl">
        <Reveal>
          <Plaque innerClassName="px-6 py-12 sm:px-12">
            <p className="label-caps text-gold-ink">{valima.details.label}</p>
            <h2 id="details-heading" className="mt-3 font-display text-3xl font-semibold tracking-[0.12em] text-emerald-900 sm:text-4xl">
              {valima.event}
            </h2>
            <Divider className="mt-6" />
            <dl className="mt-8 flex flex-col gap-7">
              <DetailRow icon={<CalendarDays className="h-5 w-5" strokeWidth={1.4} />} label={valima.details.dateLabel}>
                {valima.dateDisplay}
              </DetailRow>
              <DetailRow icon={<Clock className="h-5 w-5" strokeWidth={1.4} />} label={valima.details.timeLabel}>
                {valima.timeDisplay}
              </DetailRow>
              <DetailRow icon={<MapPin className="h-5 w-5" strokeWidth={1.4} />} label={valima.details.venueLabel}>
                <span className="block font-semibold text-emerald-900">{valima.venueName}</span>
                <span className="mt-1 block text-lg text-muted">{valima.venueAddress}</span>
              </DetailRow>
            </dl>
          </Plaque>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 grid gap-3 sm:grid-cols-3">
          <a
            href={valima.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonBase} bg-foil font-semibold text-emerald-950 hover:brightness-105`}
          >
            <Navigation aria-hidden="true" className="h-4 w-4" strokeWidth={1.6} />
            {valima.details.directions}
          </a>
          <button
            type="button"
            onClick={downloadValimaICS}
            className={`${buttonBase} border border-gold text-gold-light hover:bg-gold/10`}
          >
            <CalendarPlus aria-hidden="true" className="h-4 w-4" strokeWidth={1.6} />
            {valima.details.calendar}
          </button>
          <button
            type="button"
            onClick={handleShare}
            className={`${buttonBase} border border-gold text-gold-light hover:bg-gold/10`}
          >
            <Share2 aria-hidden="true" className="h-4 w-4" strokeWidth={1.6} />
            {valima.details.share}
          </button>
        </Reveal>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-[8px] border border-gold/70 bg-emerald-950 px-5 py-3 font-display text-xs tracking-[0.2em] text-gold-light uppercase transition-all duration-300 ${
          toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        {toast}
      </div>
    </section>
  );
}
