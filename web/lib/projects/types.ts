export type Localized = { fr?: string | null; en?: string | null };

/** Les six couleurs d'accent de DESIGN.md, dans l'ordre de la palette (spec 0003). */
export const PROJECT_COLORS = ["blue", "yellow", "lavender", "green", "orange", "violet"] as const;
export type ProjectColor = (typeof PROJECT_COLORS)[number];

/** La couleur choisie dans le Studio, sinon celle de la palette à la place du projet. */
export const projectColor = (color: ProjectColor | null | undefined, index: number): ProjectColor =>
  color ?? PROJECT_COLORS[index % PROJECT_COLORS.length];

export type ProjectCover = { src: string; alt: string };

/** Project as loaded from Sanity: both locales, so switching language needs no refetch. */
export type CmsProject = {
  slug: string;
  name: string;
  shortName: string;
  year: string;
  url: string;
  stack: string[];
  tag: Localized;
  sub: Localized;
  description: Localized;
  role: Localized;
  cover: ProjectCover | null;
  /** null: never set in the Studio. */
  hasCaseStudy: boolean | null;
  /** null: never set in the Studio. */
  color: ProjectColor | null;
};

/** Project resolved for the current locale, as rendered by the UI. */
export type ProjectItem = {
  slug: string;
  name: string;
  shortName: string;
  tag: string;
  year: string;
  sub: string;
  description: string;
  url: string;
  stack: string[];
  role?: string;
  cover?: ProjectCover;
  /** Link to /projets/<slug> instead of the live site. */
  caseStudyHref?: string;
  /** Toujours résolue : le champ du Studio, sinon la palette. */
  color: ProjectColor;
};
