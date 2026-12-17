"use client";

import { useRef } from "react";
import LigneProjet from "./LigneProjet";
import { useApparitions } from "@/lib/animations/useApparitions";
import { useCapture } from "@/lib/animations/useCapture";
import { useSiteContent } from "@/lib/content/SiteContentContext";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { useProjects } from "@/lib/projects/ProjectsContext";

/**
 * Les projets de l'accueil (spec 0003, AC-4 à AC-7) : tous, dans l'ordre du
 * Studio, en lignes séparées de filets noirs. Les lignes montent au défilement et
 * la capture de chacune suit le curseur.
 */
const ListeProjets = () => {
  const projets = useProjects();
  const { settings } = useSiteContent();
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const liste = useRef<HTMLUListElement>(null);
  useApparitions(ref);
  useCapture(liste, [projets.length]);

  return (
    <section ref={ref} id="travaux" className="page-carte accueil-projets">
      <div className="page-dedans">
        <h2 className="type-lede accueil-intro">{settings.projectsIntro}</h2>
        <ul ref={liste} className="accueil-liste" aria-label={t.accueil.projectsLabel} data-lignes>
          {projets.map((projet) => (
            <LigneProjet key={projet.slug} projet={projet} nouvelOnglet={t.accueil.newTab} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ListeProjets;
