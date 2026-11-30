import Image from "next/image";
import { valima } from "@/lib/valima";
import { Divider } from "./Divider";
import { Lattice, StarIcon } from "./Ornaments";
import { QrCode } from "./QrCode";
import { Reveal } from "./Reveal";

function ThankYouArch() {
  return (
    <div className="relative mx-auto max-w-md">
      <div className="relative rounded-t-[999px] bg-foil p-[2.5px] pb-[2.5px]">
        <div className="on-ivory relative overflow-hidden rounded-t-[999px] bg-ivory-panel px-6 pt-20 pb-12 text-center">
          <Lattice opacity={0.06} />
          <div aria-hidden="true" className="pointer-events-none absolute inset-[6px] rounded-t-[999px] border border-gold/70" />
          <div className="relative">
            <p className="font-script text-6xl leading-tight text-gold-dark sm:text-7xl">{valima.closing.thankYou}</p>
            <p className="mt-2 text-2xl text-ink italic">{valima.closing.blessings}</p>
            <p className="label-caps mt-6 text-gold-ink">{valima.closing.dua}</p>
            <Divider className="mt-8" />
            <p className="mt-7 text-xl leading-relaxed text-muted">{valima.closing.compliments}</p>
          </div>
        </div>
      </div>
      <span aria-hidden="true" className="absolute -bottom-2 -left-2">
        <StarIcon className="h-4 w-4 text-gold" />
      </span>
      <span aria-hidden="true" className="absolute -right-2 -bottom-2">
        <StarIcon className="h-4 w-4 text-gold" />
      </span>
    </div>
  );
}

export function Footer({ hasBrandLogo }: { hasBrandLogo: boolean }) {
  const { brand } = valima;

  return (
    <>
      <section aria-label={valima.closing.thankYou} className="relative overflow-hidden bg-emerald-radial px-5 py-20 sm:py-24">
        <Lattice opacity={0.14} />
        <Reveal>
          <ThankYouArch />
        </Reveal>
      </section>

      <footer className="relative bg-night px-5 pt-12 pb-28 text-center text-ivory/80">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-foil" />
        <p className="text-base tracking-wide text-ivory/70 italic">{brand.craftedBy}</p>

        <a
          href={brand.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${brand.name} on Instagram`}
          className="mx-auto mt-5 block w-fit rounded-[10px] bg-foil p-[2px]"
        >
          <span className="relative block rounded-[8px] bg-black px-8 py-5">
            <span aria-hidden="true" className="pointer-events-none absolute inset-[5px] rounded-[5px] border border-gold/60" />
            {hasBrandLogo ? (
              <Image
                src="/first-basket-logo.png"
                alt={`${brand.name} logo`}
                width={180}
                height={90}
                className="relative h-auto w-40"
              />
            ) : (
              <span className="relative block font-display text-lg font-semibold tracking-[0.3em] text-white uppercase">
                {brand.name}
              </span>
            )}
          </span>
        </a>

        <p className="mt-5 text-lg">
          {brand.followPrefix}{" "}
          <a
            href={brand.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-light underline decoration-gold/50 underline-offset-4 hover:decoration-gold-light"
          >
            {brand.handle}
          </a>{" "}
          {brand.followSuffix}
        </p>

        <div className="mx-auto mt-8 w-fit rounded-[8px] bg-foil p-[2px]">
          <div className="rounded-[6px] bg-[#fffdf6] p-1">
            <QrCode value={brand.instagram} size={120} label={`QR code: ${brand.name} Instagram`} />
          </div>
        </div>
        <p className="label-caps mt-3 text-[0.6875rem] text-gold-light/90">{brand.qrCaption}</p>

        <p className="mt-10 text-sm text-ivory/60">{brand.copyright}</p>
      </footer>
    </>
  );
}
