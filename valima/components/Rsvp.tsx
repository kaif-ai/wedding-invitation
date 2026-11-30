import { valima } from "@/lib/valima";
import { Divider } from "./Divider";
import { Lattice } from "./Ornaments";
import { Reveal } from "./Reveal";

function waLink(number: string, message: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

const buttonBase =
  "inline-flex min-h-12 items-center justify-center rounded-[8px] px-7 font-display text-[0.8125rem] tracking-[0.2em] uppercase transition-colors";

export function Rsvp() {
  const { rsvp } = valima;
  const number = rsvp.whatsApp.replace(/\D/g, "");

  return (
    <section
      id="rsvp"
      aria-labelledby="rsvp-heading"
      className="relative overflow-hidden bg-emerald-radial px-5 py-20 text-center text-ivory sm:py-24"
    >
      <Lattice opacity={0.15} />
      <Reveal className="relative mx-auto max-w-lg">
        <p className="label-caps text-gold-light">{valima.nav.rsvp}</p>
        <h2 id="rsvp-heading" className="mt-3 font-display text-3xl font-semibold tracking-[0.1em] text-ivory sm:text-4xl">
          {rsvp.heading}
        </h2>
        <Divider tone="emerald" className="mt-6" />
        {number ? (
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={waLink(number, rsvp.acceptMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonBase} bg-foil font-semibold text-emerald-950 hover:brightness-105`}
            >
              {rsvp.acceptLabel}
            </a>
            <a
              href={waLink(number, rsvp.declineMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonBase} border border-gold text-gold-light hover:bg-gold/10`}
            >
              {rsvp.declineLabel}
            </a>
          </div>
        ) : (
          <p className="mt-8 text-xl text-ivory/75 italic">{rsvp.unavailable}</p>
        )}
      </Reveal>
    </section>
  );
}
