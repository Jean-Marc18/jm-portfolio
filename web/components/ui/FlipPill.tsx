import PageLink from "./PageLink";
import PillAttente from "./PillAttente";
import type { CSSProperties, ReactNode } from "react";

/** Les couleurs d'accent de DESIGN.md, pour la face cachée d'une pastille. */
export type Face = "blue" | "yellow" | "green" | "lavender" | "orange" | "violet";

type FlipPillProps = {
  href: string;
  children: ReactNode;
  /** La couleur de la face qui apparaît au survol, au focus et sur la page en cours. */
  face: Face;
  /** `light` : blanche devant ; `dark` : noire devant (l'action principale) ;
      `on-dark` : noire cernée de blanc, sur le fond noir du pied de page. */
  tone?: "light" | "dark" | "on-dark";
  /** `nav` : 40 px de haut ; `button` : 52 px. */
  size?: "nav" | "button";
  /** La page en cours : la face de couleur reste visible. */
  current?: boolean;
  /** Un lien hors du site, ou un fichier à télécharger : une balise `a` simple. */
  external?: boolean;
  download?: boolean;
  className?: string;
};

/**
 * La pastille à deux faces (DESIGN.md, « nav-pill » et « nav-pill-face ») : blanche
 * devant, de couleur derrière ; la face avant bascule vers le haut et la face de
 * couleur la remplace avec le ressort. Le texte n'est lu qu'une fois : la face
 * arrière est masquée aux lecteurs d'écran.
 */
const FlipPill = ({
  href,
  children,
  face,
  tone = "light",
  size = "nav",
  current = false,
  external = false,
  download = false,
  className = "",
}: FlipPillProps) => {
  const classes = [
    "flip-pill",
    size === "button" ? "type-action-lg" : "type-action",
    tone !== "light" && `flip-pill--${tone}`,
    size === "button" && "flip-pill--button",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const style = {
    "--face": `var(--color-accent-${face})`,
    "--face-text": face === "violet" ? "var(--color-on-violet)" : "var(--color-on-accent)",
  } as CSSProperties;

  const faces = (
    <>
      <span className="flip-pill__front">{children}</span>
      <span className="flip-pill__back" aria-hidden="true">
        {children}
      </span>
    </>
  );

  if (external || download) {
    return (
      <a
        className={classes}
        style={style}
        href={href}
        {...(download ? { download: "" } : {})}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {faces}
      </a>
    );
  }

  return (
    <PageLink
      className={classes}
      style={style}
      href={href}
      aria-current={current ? "page" : undefined}
    >
      {faces}
      <PillAttente />
    </PageLink>
  );
};

export default FlipPill;
