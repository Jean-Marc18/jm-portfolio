"use client";

import FlipPill from "@/components/ui/FlipPill";
import { useSiteContent } from "@/lib/content/SiteContentContext";
import { useLanguage } from "@/lib/i18n/LanguageContext";

/**
 * Le héros de l'accueil (spec 0003, AC-2) : le nom, un mot par ligne, l'accroche
 * et deux boutons, dans une carte bleu pâle de la hauteur de l'écran.
 */
const HerosAccueil = () => {
  const { settings } = useSiteContent();
  const { t } = useLanguage();
  const mots = settings.heroName.split(/\s+/).filter(Boolean);

  return (
    <section className="page-carte page-carte--tint accueil-heros">
      <div className="page-dedans">
        <h1 className="type-display accueil-nom">
          {mots.map((mot) => (
            <span key={mot} className="accueil-nom__ligne">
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
