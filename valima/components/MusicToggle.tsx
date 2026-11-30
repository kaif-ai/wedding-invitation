"use client";

import { Music, VolumeX } from "lucide-react";
import { useRef, useState } from "react";
import { valima } from "@/lib/valima";

export function MusicToggle({ src }: { src: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = async () => {
    const element = audio.current;
    if (!element) return;
    if (playing) {
      element.pause();
      setPlaying(false);
      return;
    }
    try {
      await element.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audio} src={src} loop preload="none" />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? valima.a11y.musicPause : valima.a11y.musicPlay}
        className="fixed right-4 bottom-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-foil p-[2px] sm:right-6 sm:bottom-6"
      >
        <span className="flex h-full w-full items-center justify-center rounded-full bg-emerald-900 text-gold-light">
          {playing ? <Music className="h-5 w-5" strokeWidth={1.5} /> : <VolumeX className="h-5 w-5" strokeWidth={1.5} />}
        </span>
      </button>
    </>
  );
}
