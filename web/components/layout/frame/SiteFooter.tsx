"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import FlipPill, { type Face } from "@/components/ui/FlipPill";
import { routePaths } from "@/constants";
import { useSiteContent } from "@/lib/content/SiteContentContext";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { useMarqueePaused } from "@/lib/motion/marquee";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** L'ordre des couleurs des tuiles, celui de l'écran approuvé. */
const TILE_FACES: Face[] = ["blue", "yellow", "lavender", "green", "orange", "violet"];
const NAME = ["Jean-Marc", "Koffi"];
/** Trois fois le nom, puis la même suite une seconde fois pour boucler sans couture. */
const TILES = Array.from({ length: 12 }, (_, i) => NAME[i % 2]);

/**
 * Le pied de page (DESIGN.md, « footer » et « footer-link ») : sur le fond noir,
 * le titre d'appel, deux boutons, les liens, puis le nom
 * en tuiles de couleur qui défilent et changent de sens avec le défilement.
 */
const SiteFooter = () => {
  const { t } = useLanguage();
  const { settings } = useSiteContent();
  const tilesRef = useRef<HTMLDivElement>(null);
  const loopRef = useRef<gsap.core.Tween | null>(null);
  const paused = useMarqueePaused();
  const cvIsRemote = /^https?:\/\//.test(settings.cvUrl);

  useGSAP(
    () => {
      const row = tilesRef.current;
      if (!row || prefersReducedMotion()) return;
      const loop = gsap.to(row, { xPercent: -50, repeat: -1, duration: 28, ease: "none" });
      loopRef.current = loop;
      ScrollTrigger.create({
        trigger: row,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (s) => loop.timeScale(s.direction),
      });
    },
    { scope: tilesRef },
  );

  // Le bouton de la bande arrête aussi les tuiles.
  useEffect(() => {
    if (paused) loopRef.current?.pause();
    else loopRef.current?.play();
  }, [paused]);

  return (
    <footer className="site-footer">
      <h2 className="site-footer__title type-title">{settings.footerHeadline}</h2>

      <div className="site-footer__buttons">
        <FlipPill href={routePaths.contact} face="yellow" tone="on-dark" size="button">
          {t.footer.contact}
        </FlipPill>
        <FlipPill
          href={settings.cvUrl}
          face="lavender"
          tone="on-dark"
          size="button"
          download
          external={cvIsRemote}
        >
          {t.footer.cv}
        </FlipPill>
      </div>

      <ul className="site-footer__links type-small" aria-label={t.footer.links}>
        <li>{settings.location}</li>
        {settings.socialLinks.map((link) => (
          <li key={link.url}>
            <a href={link.url} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <div ref={tilesRef} className="site-tiles" aria-hidden="true">
        {TILES.map((name, i) => {
          const face = TILE_FACES[i % TILE_FACES.length];
          return (
            <span
              key={i}
              className="type-title-xl italic"
              data-face={face}
              style={{ "--tuile": `var(--color-accent-${face})` } as CSSProperties}
            >
              {name}
            </span>
          );
        })}
      </div>
    </footer>
  );
};

export default SiteFooter;
