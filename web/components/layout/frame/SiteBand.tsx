"use client";

import { useRef } from "react";
import { useSiteContent } from "@/lib/content/SiteContentContext";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";

const REPEATS = 6;

/**
 * La bande lavande du haut de chaque page (DESIGN.md, « band ») : la phrase de
 * disponibilité, en boucle, qui change de sens avec le défilement. Les lecteurs
 * d'écran la lisent une fois ; les pistes qui défilent leur sont masquées.
 */
const SiteBand = () => {
  const { settings } = useSiteContent();
  const bandRef = useRef<HTMLDivElement>(null);
  const text = settings.availabilityHeadline;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tracks = bandRef.current?.querySelectorAll(".site-band__track");
      if (!tracks?.length) return;
      const loop = gsap.to(tracks, { xPercent: -100, repeat: -1, duration: 22, ease: "none" });
      ScrollTrigger.create({ onUpdate: (s) => loop.timeScale(s.direction) });
    },
    { scope: bandRef, dependencies: [text], revertOnUpdate: true },
  );

  const track = (
    <div className="site-band__track type-label" aria-hidden="true">
      {Array.from({ length: REPEATS }, (_, i) => (
        <span key={i}>{text}</span>
      ))}
    </div>
  );

  return (
    <div ref={bandRef} className="site-band">
      <p className="sr-only">{text}</p>
      {track}
      {track}
    </div>
  );
};

export default SiteBand;
