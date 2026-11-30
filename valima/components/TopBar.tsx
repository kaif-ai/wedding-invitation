"use client";

import { useEffect, useState } from "react";
import { valima } from "@/lib/valima";
import { Monogram } from "./Monogram";

export function TopBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.85);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0"
      }`}
      aria-hidden={!visible}
    >
      <div className="border-b border-gold/40 bg-emerald-950/92 backdrop-blur-sm">
        <nav aria-label="Primary" className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <a href="#top" aria-label={valima.a11y.backToTop} tabIndex={visible ? 0 : -1} className="flex min-h-11 items-center">
            <Monogram className="h-9 w-9" />
          </a>
          <ul className="flex items-center gap-1">
            {[
              { href: "#details", label: valima.nav.details },
              { href: "#rsvp", label: valima.nav.rsvp },
            ].map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  tabIndex={visible ? 0 : -1}
                  className="label-caps flex min-h-11 items-center px-3 text-gold-light transition-colors hover:text-ivory"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
