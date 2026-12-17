"use client";

import { useRef } from "react";
import FlipPill from "@/components/ui/FlipPill";
import { useSiteContent } from "@/lib/content/SiteContentContext";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { useLettresQuiRoulent } from "@/lib/animations/useLettresQuiRoulent";
import { useMontee } from "@/lib/animations/useMontee";

/**
 * Le héros de l'accueil (spec 0003, AC-2) : le nom, un mot par ligne, l'accroche
 * et deux boutons, dans une carte bleu pâle de la hauteur de l'écran. Les lettres
 * du nom roulent, puis l'accroche et les boutons montent (AC-3).
 */
const HerosAccueil = () => {
  const { settings } = useSiteContent();
  const { t } = useLanguage();
  const mots = settings.heroName.split(/\s+/).filter(Boolean);
  const ref = useRef<HTMLElement>(null);
  useLettresQuiRoulent(ref);
  useMontee(ref, { apres: 0.6 });

  return (
    <section ref={ref} className="page-carte page-carte--tint accueil-heros">
      <div className="page-dedans">
        <h1 className="type-display accueil-nom" data-lettres>
          {mots.map((mot, i) => (
            <span key={mot} className="accueil-nom__ligne">
              {i > 0 && " "}
              {mot}
            </span>
          ))}
        </h1>
        <p className="type-lede accueil-accroche" data-monte>
          {settings.heroTagline}
        </p>
        <div className="page-boutons" data-monte>
          <FlipPill href="#travaux" face="yellow" size="button">
            {t.accueil.seeProjects}
          </FlipPill>
          <FlipPill href="/contact" face="green" tone="dark" size="button">
            {t.accueil.contactMe}
          </FlipPill>
        </div>
      </div>
    </section>
  );
};

export default HerosAccueil;
