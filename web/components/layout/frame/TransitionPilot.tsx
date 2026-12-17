"use client";

import { usePathname } from "next/navigation";
import { ViewTransition, useEffect, useLayoutEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/gsap";
import { marquerArrivee } from "@/lib/animations/cover";
import { lenisInstance } from "@/components/common/SmoothScroll";
import { CARROUSEL_AVANT } from "@/components/ui/PageLink";

/** L'événement qui prévient la navigation qu'un carrousel va partir. */
export const CARROUSEL_DEPART = "carrousel:depart";

/** Marge ajoutée à la durée du carrousel pendant laquelle les intros se posent. */
const MARGE_S = 0.1;
/** Le fondu de « moins d'animation » (DESIGN.md, motion). */
const FONDU_MS = 300;

const supporte = () =>
  typeof document !== "undefined" && "startViewTransition" in document;

/** Le préchargeur joue encore : html n'a pas encore sa classe `jmk-preloaded`. */
const prechargeurActif = () =>
  !document.documentElement.classList.contains("jmk-preloaded");

/** La durée du carrousel, lue sur son jeton de mouvement. */
const dureeCarrousel = () => {
  const brut = getComputedStyle(document.documentElement).getPropertyValue(
    "--motion-page-transition-duration",
  );
  const valeur = parseFloat(brut);
  if (!Number.isFinite(valeur) || valeur <= 0) return 1450;
  // Le jeton peut s'écrire en millisecondes ou en secondes.
  return /ms\s*$/.test(brut) ? valeur : valeur * 1000;
};

/** Le chemin et la requête, sans barre finale, pour comparer deux adresses. */
const cle = (url: URL) =>
  (url.pathname.replace(/\/+$/, "") || "/") + url.search;

/** Le titre principal de la page reçoit le focus, sans faire défiler. */
const focaliserTitre = () => {
  const cible =
    document.querySelector<HTMLElement>("main h1") ??
    document.querySelector<HTMLElement>("main");
  if (!cible) return;
  if (!cible.hasAttribute("tabindex")) cible.setAttribute("tabindex", "-1");
  cible.focus({ preventScroll: true });
};

/**
 * Le pilote du carrousel entre les pages (spec 0002).
 *
 * - Il rend un témoin minuscule, réglé sur l'adresse : c'est lui qui fait
 *   démarrer la View Transition, et seulement pour le type `carrousel-avant`.
 *   Le carrousel lui-même anime la capture de toute la fenêtre
 *   (`app/styles/transition.css`).
 * - Au clic sur un lien interne : il arme le carrousel, prévient la navigation,
 *   et ignore tout clic tant qu'un carrousel est en cours.
 * - À l'arrivée : la page arrive complète (ses intros se posent sans jouer),
 *   le haut de page, Lenis arrêté le temps du carrousel, puis le focus sur le
 *   titre principal.
 * Le retour arrière n'est pas animé par le routeur : il change de page
 * directement, à sa position de défilement.
 */
const TransitionPilot = () => {
  const pathname = usePathname();
  const premier = useRef(true);
  const arme = useRef(false);
  const enTransition = useRef(false);

  // React neutralise la capture de la fenêtre quand aucune frontière ne touche
  // la racine, sauf si `html` porte déjà son nom en style direct : c'est elle
  // que le carrousel anime.
  useEffect(() => {
    const html = document.documentElement;
    html.style.setProperty("view-transition-name", "root");
    return () => {
      html.style.removeProperty("view-transition-name");
    };
  }, []);

  useEffect(() => {
    const auClic = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
      const lien = (e.target as Element | null)?.closest?.("a[href]");
      if (!(lien instanceof HTMLAnchorElement)) return;
      if (lien.hasAttribute("download")) return;
      if (lien.target && lien.target !== "_self") return;
      const cible = new URL(lien.href, location.href);
      if (cible.origin !== location.origin) return;
      if (cle(cible) === cle(new URL(location.href))) return;

      if (enTransition.current) {
        e.preventDefault();
        return;
      }
      if (!supporte() || prechargeurActif()) return;
      arme.current = true;
      window.dispatchEvent(new Event(CARROUSEL_DEPART));
    };
    document.addEventListener("click", auClic, true);
    return () => document.removeEventListener("click", auClic, true);
  }, []);

  useLayoutEffect(() => {
    if (premier.current) {
      premier.current = false;
      return;
    }
    const carrousel = arme.current;
    arme.current = false;

    if (!carrousel) {
      // Retour, suivant, ou navigateur sans support : changement direct.
      lenisInstance?.resize();
      focaliserTitre();
      return;
    }

    const calme = prefersReducedMotion();
    const ms = calme ? FONDU_MS : dureeCarrousel();
    // La navigation reste en haut pendant le carrousel et ne tombe qu'une fois la
    // page posée, comme dans la maquette (transition.css, data-nav-attente).
    const html = document.documentElement;
    if (!calme) html.setAttribute("data-nav-attente", "");
    // La page arrive complète : ses intros se posent sans jouer.
    marquerArrivee(ms / 1000 + MARGE_S);
    lenisInstance?.scrollTo(0, { immediate: true, force: true });
    lenisInstance?.stop();
    enTransition.current = true;
    focaliserTitre();

    const fin = window.setTimeout(() => {
      enTransition.current = false;
      html.removeAttribute("data-nav-attente");
      lenisInstance?.start();
      focaliserTitre();
    }, ms);
    return () => {
      window.clearTimeout(fin);
      enTransition.current = false;
      html.removeAttribute("data-nav-attente");
      lenisInstance?.start();
    };
  }, [pathname]);

  return (
    <ViewTransition
      key={pathname}
      default="none"
      enter={{ [CARROUSEL_AVANT]: "vt-temoin", default: "none" }}
      exit={{ [CARROUSEL_AVANT]: "vt-temoin", default: "none" }}
    >
      <span className="vt-temoin" aria-hidden="true" />
    </ViewTransition>
  );
};

export default TransitionPilot;
