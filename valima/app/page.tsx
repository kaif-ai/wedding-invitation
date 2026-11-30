import { existsSync } from "node:fs";
import path from "node:path";
import { Countdown } from "@/components/Countdown";
import { EventDetails } from "@/components/EventDetails";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Invitation } from "@/components/Invitation";
import { MusicToggle } from "@/components/MusicToggle";
import { NikahLink } from "@/components/NikahLink";
import { Rsvp } from "@/components/Rsvp";
import { TopBar } from "@/components/TopBar";
import { VenueQR } from "@/components/VenueQR";
import { Verse } from "@/components/Verse";

function publicFileExists(file: string) {
  return existsSync(path.join(process.cwd(), "public", file));
}

export default function Page() {
  const hasMusic = publicFileExists("music.mp3");
  const hasBrandLogo = publicFileExists("first-basket-logo.png");

  return (
    <>
      <TopBar />
      <main>
        <Hero />
        <Verse />
        <Invitation />
        <Countdown />
        <EventDetails />
        <VenueQR />
        <Rsvp />
        <NikahLink />
        <Footer hasBrandLogo={hasBrandLogo} />
      </main>
      {hasMusic ? <MusicToggle src="/music.mp3" /> : null}
    </>
  );
}
