import Image from "next/image";
import type { CSSProperties } from "react";
import PageLink from "@/components/ui/PageLink";
import type { ProjectItem } from "@/lib/projects/types";

/**
 * Une ligne de projet (spec 0003, AC-4 et AC-5) : le nom, le sous-titre, l'année.
 * Au survol ou au focus, elle se remplit de la couleur du projet depuis le bas, et
 * sa capture sort au-dessus d'elle. Elle mène à l'étude de cas quand il y en a une,
 * sinon au site du projet, dans un nouvel onglet annoncé.
 */
const LigneProjet = ({ projet, nouvelOnglet }: { projet: ProjectItem; nouvelOnglet: string }) => {
  const style = {
    "--ligne-face": `var(--color-accent-${projet.color})`,
    "--ligne-sur": projet.color === "violet" ? "var(--color-on-violet)" : "var(--color-on-accent)",
  } as CSSProperties;

  const contenu = (
    <>
      <span className="type-project-name">{projet.name}</span>
      <span className="accueil-ligne__quoi">{projet.sub}</span>
      <span className="accueil-ligne__an">{projet.year}</span>
      {projet.cover && (
        <span className="accueil-apercu" data-capture aria-hidden="true">
          <span className="accueil-apercu__carte">
            <Image src={projet.cover.src} alt="" width={660} height={495} sizes="330px" />
          </span>
        </span>
      )}
    </>
  );

  return (
    <li className="accueil-ligne">
      {projet.caseStudyHref ? (
        <PageLink href={projet.caseStudyHref} style={style}>
          {contenu}
        </PageLink>
      ) : (
        <a href={projet.url} target="_blank" rel="noopener noreferrer" style={style}>
          {contenu}
          <span className="sr-only">{nouvelOnglet}</span>
        </a>
      )}
    </li>
  );
};

export default LigneProjet;
