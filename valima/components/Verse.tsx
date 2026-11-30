import { valima } from "@/lib/valima";
import { Divider } from "./Divider";
import { Lattice } from "./Ornaments";
import { Reveal } from "./Reveal";

export function Verse() {
  return (
    <section
      id="verse"
      aria-label={valima.a11y.verse}
      className="on-ivory relative overflow-hidden bg-ivory-panel px-6 py-20 text-center sm:py-28"
    >
      <Lattice opacity={0.06} />
      <div className="relative mx-auto max-w-2xl">
        <Reveal>
          <blockquote>
            <p lang="ar" dir="rtl" className="text-[1.9rem] leading-[1.95] text-emerald-900 sm:text-5xl sm:leading-[1.9] md:text-[3.25rem]">
              {valima.verse.arabic.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </blockquote>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-xl text-[1.3rem] leading-[1.65] text-ink sm:text-2xl">
            {valima.verse.english}
          </p>
          <p className="mt-5 text-xl text-gold-ink italic">{valima.verse.reference}</p>
        </Reveal>
        <Divider className="mt-10" />
      </div>
    </section>
  );
}
