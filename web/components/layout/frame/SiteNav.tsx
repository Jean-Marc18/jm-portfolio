"use client";

import Image from "next/image";
import PageLink from "@/components/ui/PageLink";
import { CARROUSEL_DEPART } from "./TransitionPilot";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import LanguageSwitch from "@/components/common/LanguageSwitch";
import FlipPill, { type Face } from "@/components/ui/FlipPill";
import { routePaths, type RouteKey } from "@/constants";
import { useLanguage } from "@/lib/i18n/LanguageContext";

/** Les pastilles qui s'escamotent, dans l'ordre, et leur face (DESIGN.md, « Components »). */
const FOLD: { key: RouteKey; face: Face }[] = [
  { key: "travaux", face: "blue" },
  { key: "services", face: "yellow" },
  { key: "about", face: "green" },
];

/** Sous 760 px, les pastilles passent au style action-sm (DESIGN.md, « Typography »). */
const PILL_SMALL = "max-[760px]:type-action-sm";

/** Une page de projet appartient à la rubrique Travaux. */
const isCurrent = (key: RouteKey, pathname: string) => {
  const path = routePaths[key];
  if (key === "travaux" && pathname.startsWith("/projets/")) return true;
  return pathname === path || pathname.startsWith(`${path}/`);
};

/**
 * La navigation (DESIGN.md, « Layout » et « Motion ») : fixe, le rond du logo à
 * gauche, les pastilles à droite. En descendant, Travaux, Services et À propos
 * s'escamotent vers le haut ; ils reviennent en remontant. Le rond de la langue
 * et Contact restent. Sous 520 px, un rond « + » fait entrer les trois autres
 * par la droite.
 */
const SiteNav = () => {
  const { t } = useLanguage();
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const plusRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [folded, setFolded] = useState(false);

  // Escamoter en descendant, rendre en remontant : 10 px de seuil pour ignorer
  // les tremblements, et rien dans les 60 premiers pixels.
  useEffect(() => {
    let last = window.scrollY;
    let hidden = false;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 10) return;
      const down = y > last && y > 60;
      last = y;
      if (down !== hidden) {
        hidden = down;
        setFolded(down);
      }
    };
    // Un carrousel part : la navigation se déplie, pour monter et redescendre
    // entière (spec 0002).
    const onDepart = () => {
      hidden = false;
      last = 0;
      setFolded(false);
      setOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener(CARROUSEL_DEPART, onDepart);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener(CARROUSEL_DEPART, onDepart);
    };
  }, []);

  // Le menu se referme quand on change de page.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Échap le referme et rend le focus au « + » ; un clic ailleurs aussi.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      plusRef.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <nav
      ref={navRef}
      className="site-nav"
      aria-label={t.nav.main}
      data-escamotee={folded}
      data-ouverte={open}
    >
      <PageLink
        className="site-logo"
        href={routePaths.home}
        aria-label={`Jean-Marc Koffi, ${t.nav.home}`}
        aria-current={pathname === routePaths.home ? "page" : undefined}
      >
        <Image src="/logo-portrait.jpg" alt="" width={46} height={46} priority />
      </PageLink>

      <ul className="site-nav__list">
        <li className="site-nav__plus-item">
          <button
            ref={plusRef}
            type="button"
            className="site-nav__round site-nav__plus"
            aria-expanded={open}
            aria-label={t.nav.menu}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="site-nav__plus-bar site-nav__plus-bar--h" aria-hidden="true" />
            <span className="site-nav__plus-bar site-nav__plus-bar--v" aria-hidden="true" />
          </button>
        </li>
        {FOLD.map(({ key, face }, rang) => (
          <li
            key={key}
            className="site-nav__fold"
            style={{ "--rang": rang } as CSSProperties}
          >
            <FlipPill
              href={routePaths[key]}
              face={face}
              current={isCurrent(key, pathname)}
              className={PILL_SMALL}
            >
              {t.nav[key]}
            </FlipPill>
          </li>
        ))}
        <li className="site-nav__keep site-nav__keep--lang">
          <LanguageSwitch />
        </li>
        <li className="site-nav__keep">
          <FlipPill
            href={routePaths.contact}
            face="lavender"
            tone="dark"
            current={isCurrent("contact", pathname)}
            className={PILL_SMALL}
          >
            {t.nav.contact}
          </FlipPill>
        </li>
      </ul>
    </nav>
  );
};

export default SiteNav;
