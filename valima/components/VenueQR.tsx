import { valima } from "@/lib/valima";
import { Lattice, Plaque } from "./Ornaments";
import { QrCode } from "./QrCode";
import { Reveal } from "./Reveal";

export function VenueQR() {
  return (
    <section aria-label={valima.qr.caption} className="on-ivory relative overflow-hidden bg-ivory-panel px-5 py-20 text-center">
      <Lattice opacity={0.06} />
      <Reveal className="relative mx-auto w-fit">
        <Plaque innerClassName="px-8 pt-8 pb-7">
          <div className="mx-auto w-fit rounded-[6px] border border-gold/50 bg-[#fffdf6] p-1">
            <QrCode value={valima.mapsUrl} size={180} label={`QR code: ${valima.venueName} location`} />
          </div>
          <p className="label-caps mt-5 text-gold-ink">{valima.qr.caption}</p>
          <p className="mt-1 text-lg text-muted italic">{valima.venueName}</p>
        </Plaque>
      </Reveal>
    </section>
  );
}
