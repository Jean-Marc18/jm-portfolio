import Link from "next/link";
import type { ComponentProps } from "react";

/** Le type de transition que le carrousel écoute (spec 0002). */
export const CARROUSEL_AVANT = "carrousel-avant";

/**
 * Le seul lien interne du site : `next/link` avec le type de transition du
 * carrousel. Un lien vers la page en cours, une ancre ou un changement de langue
 * ne changent pas d'adresse, donc ne déclenchent rien (voir `TransitionPilot`).
 * Un lien externe ou un téléchargement reste une balise `a` simple.
 */
const PageLink = (props: ComponentProps<typeof Link>) => (
  <Link transitionTypes={[CARROUSEL_AVANT]} {...props} />
);

export default PageLink;
