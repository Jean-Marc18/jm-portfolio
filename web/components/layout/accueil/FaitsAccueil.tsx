"use client";

import { useRef } from "react";
import { useApparitions } from "@/lib/animations/useApparitions";
import { useSiteContent } from "@/lib/content/SiteContentContext";
import { SUPPORTED_LOCALES } from "@/lib/i18n/config";
import { useLanguage } from "@/lib/i18n/LanguageContext";

/** « Abidjan, Côte d'Ivoire (GMT+0) » → « Abidjan, Côte d'Ivoire » */
const sansParentheses = (texte: string) => texte.replace(/\s*\([^)]*\)/g, "").trim();
const avecPoint = (texte: string) => (/[.!?]$/.test(texte) ? texte : `${texte}.`);

/** Les couleurs des quatre cartes, celles de la maquette. */
const COULEURS = ["orange", "yellow", "blue", "violet"] as const;

/**
 * Les faits (spec 0003, AC-9) : quatre cartes de couleur, les années
 * d'expérience, le dernier poste, les langues, la ville. Elles arrivent en 3D au
 * défilement (AC-10).
 */
const FaitsAccueil = () => {
  const { settings, experiences } = useSiteContent();
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  useApparitions(ref);

  const dernier = experiences[0];
  const [ville, ...pays] = sansParentheses(settings.location).split(",");
  const faits = [
    { grand: `${settings.yearsOfExperience} ${t.accueil.yearsUnit}`, legende: t.accueil.yearsCaption },
    dernier && { grand: dernier.company, legende: `${t.accueil.lastRole}, ${dernier.period}.` },
    {
      grand: SUPPORTED_LOCALES.map((l) => l.toUpperCase()).join(" · "),
      legende: avecPoint(sansParentheses(settings.languages).replace(/\s*·\s*/g, ", ")),
    },
    { grand: ville.trim(), legende: avecPoint(pays.join(",").trim()) },
  ].filter((f): f is { grand: string; legende: string } => Boolean(f));

  return (
    <section ref={ref} className="page-carte accueil-faits-carte">
      <h2 className="sr-only">{t.accueil.factsTitle}</h2>
      <div className="accueil-faits" data-cartes>
        {faits.map((fait, i) => (
          <div key={fait.grand} className={`accueil-fait accueil-fait--${COULEURS[i]}`} data-carte>
            <p className="type-stat accueil-fait__grand">{fait.grand}</p>
            <p className="accueil-fait__legende">{fait.legende}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FaitsAccueil;
