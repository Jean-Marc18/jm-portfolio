"use client";

import { useRef } from "react";
import FlipPill, { type Face } from "@/components/ui/FlipPill";
import { useApparitions } from "@/lib/animations/useApparitions";
import { useSiteContent } from "@/lib/content/SiteContentContext";
import { useLanguage } from "@/lib/i18n/LanguageContext";

/** Les faces des deux boutons, celles de la maquette. */
const FACES: Face[] = ["blue", "yellow"];

/**
 * La méthode (spec 0003, AC-8) : un titre incliné dont un mot tient dans une
 * pastille violette, un texte, et les deux sites de la méthode, chacun dans un
 * nouvel onglet. Le titre entre lettre à lettre au défilement (AC-10).
 */
const MethodeAccueil = () => {
  const { settings } = useSiteContent();
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  useApparitions(ref);

  return (
    <section ref={ref} className="page-carte page-carte--tint accueil-methode">
      <div className="page-dedans">
        <h2 className="type-title-xl accueil-methode__titre" data-incline>
          {settings.methodTitle}{" "}
          <span className="accueil-en-ligne">{settings.methodHighlight}</span>
        </h2>
        <p className="accueil-methode__texte">{settings.methodText}</p>
        <div className="page-boutons">
          {settings.methodLinks.map((lien, i) => (
            <FlipPill key={lien.url} href={lien.url} face={FACES[i % FACES.length]} size="button" external>
              {lien.label}
              <span className="sr-only">{t.accueil.newTab}</span>
            </FlipPill>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MethodeAccueil;
