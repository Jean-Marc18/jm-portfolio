"use client";

import { useEffect, useRef } from "react";
import { useSiteContent } from "@/lib/content/SiteContentContext";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { setMarqueePaused, useMarqueePaused } from "@/lib/motion/marquee";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";

const REPEATS = 6;

/**
 * La bande lavande du haut de chaque page (DESIGN.md, « band ») : la phrase de
 * disponibilité, en boucle, qui change de sens avec le défilement. Les lecteurs
 * d'écran la lisent une fois ; les pistes qui défilent leur sont masquées. Le
 * bouton à droite arrête et relance la bande et les tuiles du pied de page.
 */
const SiteBand = () => {
  const { settings } = useSiteContent();
  const { t } = useLanguage();
  const paused = useMarqueePaused();
  const bandRef = useRef<HTMLDivElement>(null);
  const loopRef = useRef<gsap.core.Tween | null>(null);
  const text = settings.availabilityHeadline;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tracks = bandRef.current?.querySelectorAll(".site-band__track");
      if (!tracks?.length) return;
      const loop = gsap.to(tracks, { xPercent: -100, repeat: -1, duration: 22, ease: "none" });
      loopRef.current = loop;
      ScrollTrigger.create({ onUpdate: (s) => loop.timeScale(s.direction) });
    },
    { scope: bandRef, dependencies: [text], revertOnUpdate: true },
  );

  useEffect(() => {
    if (paused) loopRef.current?.pause();
    else loopRef.current?.play();
  }, [paused, text]);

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
      <button
        type="button"
        className="site-band__toggle"
        aria-label={paused ? t.nav.marqueePlay : t.nav.marqueePause}
        onClick={() => setMarqueePaused(!paused)}
      >
        {paused ? (
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2 1 L11 6 L2 11 Z" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <rect x="2" y="1" width="3" height="10" fill="currentColor" />
            <rect x="7" y="1" width="3" height="10" fill="currentColor" />
          </svg>
        )}
      </button>
    </div>
  );
};

export default SiteBand;
