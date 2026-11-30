import { valima } from "@/lib/valima";
import { Divider } from "./Divider";
import { Lattice, Plaque } from "./Ornaments";
import { Reveal } from "./Reveal";

function Ampersand() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-4 py-4">
      <span className="h-px w-16 bg-foil sm:w-24" />
      <span className="font-script text-6xl leading-none text-gold-dark sm:text-7xl">&amp;</span>
      <span className="h-px w-16 bg-foil sm:w-24" />
    </div>
  );
}

export function Invitation() {
  const { bride, groom } = valima;

  return (
    <section aria-labelledby="invitation-heading" className="on-ivory relative overflow-hidden bg-ivory text-center">
      <Lattice opacity={0.05} />
      <div className="relative mx-auto max-w-xl px-5 pt-20 pb-16 sm:pt-24">
        <Reveal>
          <h2 id="invitation-heading" className="sr-only">
            {valima.a11y.couple}
          </h2>
          <p className="mx-auto max-w-md text-[1.375rem] leading-[1.65] text-ink italic sm:text-2xl">
            {valima.invitationLine}
          </p>
        </Reveal>

        <div className="mt-12">
          <Reveal>
            <Plaque innerClassName="px-6 py-10 sm:px-10">
              <p className="label-caps text-gold-ink">{bride.label}</p>
              {bride.name ? (
                <p className="mt-3 text-4xl leading-tight font-bold text-emerald-900">{bride.name}</p>
              ) : null}
              <p className="mt-4 text-lg text-muted italic">{bride.parentsPrefix}</p>
              <p className="mt-1 text-[1.375rem] leading-snug font-semibold text-ink sm:text-2xl">{bride.parents}</p>
            </Plaque>
          </Reveal>

          <Ampersand />

          <Reveal>
            <Plaque innerClassName="px-6 py-10 sm:px-10">
              <p className="label-caps text-gold-ink">{groom.label}</p>
              <p className="mt-3 text-[2.15rem] leading-tight font-bold text-emerald-900 sm:text-5xl">{groom.name}</p>
              <p className="mt-3 font-display text-sm tracking-[0.2em] text-gold-ink uppercase">{groom.title}</p>
              <p className="mx-auto mt-2 max-w-xs text-lg leading-relaxed text-muted">{groom.education}</p>
              <Divider className="my-6 max-w-[10rem]" />
              <p className="text-lg text-muted italic">{groom.parentsPrefix}</p>
              <p className="mt-1 text-[1.375rem] leading-snug font-semibold text-ink sm:text-2xl">{groom.parents}</p>
              <p className="mt-2 text-lg text-muted">{groom.fatherOccupation}</p>
            </Plaque>
          </Reveal>
        </div>
      </div>
      <div aria-hidden="true" className="h-28 bg-gradient-to-b from-ivory to-emerald-900 sm:h-36" />
    </section>
  );
}
