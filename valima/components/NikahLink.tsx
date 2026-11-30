import { ArrowUpRight } from "lucide-react";
import { valima } from "@/lib/valima";
import { Reveal } from "./Reveal";

export function NikahLink() {
  return (
    <section aria-label={valima.nikah.info} className="on-ivory border-y border-gold/40 bg-ivory px-5 py-10">
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center md:flex-row md:justify-between md:text-left">
        <p className="max-w-md text-xl leading-relaxed text-ink italic">{valima.nikah.text}</p>
        <a
          href={valima.nikah.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-[8px] border border-gold-dark px-6 font-display text-[0.8125rem] tracking-[0.18em] text-gold-ink uppercase transition-colors hover:bg-gold/10"
        >
          {valima.nikah.cta}
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.6} />
        </a>
      </Reveal>
    </section>
  );
}
