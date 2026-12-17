"use client";

import { type RefObject } from "react";
import {
  EASE_RESSORT,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  SplitText,
  useGSAP,
} from "@/lib/gsap";
import { introSautee } from "./cover";

const DEPART = "top 85%";

/**
 * Les apparitions au défilement (spec 0003, AC-10), une fois chacune :
 * - `[data-incline]` entre lettre à lettre, depuis la fin ;
 * - les enfants de `[data-lignes]` montent l'un après l'autre ;
 * - les `[data-carte]` de `[data-cartes]` arrivent en 3D.
 * Rien avec moins d'animation. En arrivant par le carrousel, ce qui est déjà à
 * l'écran reste tel que la carte l'a montré : le rejouer ferait sauter la page.
 */
export const useApparitions = (scope: RefObject<HTMLElement | null>) => {
  useGSAP(
    () => {
      const racine = scope.current;
      if (!racine || prefersReducedMotion()) return;
      const arrivee = introSautee();
      const dejaVu = (el: Element) => arrivee && el.getBoundingClientRect().top < innerHeight;
      const auDefilement = (trigger: Element, jouer: () => void) =>
        ScrollTrigger.create({ trigger, start: DEPART, once: true, onEnter: jouer });

      racine.querySelectorAll<HTMLElement>("[data-incline]").forEach((titre) => {
        if (dejaVu(titre)) return;
        const decoupe = SplitText.create(titre, { type: "words, chars" });
        gsap.set(decoupe.chars, { x: "-0.25em", autoAlpha: 0 });
        auDefilement(titre, () =>
          gsap.to(decoupe.chars, {
            x: 0,
            autoAlpha: 1,
            duration: 0.65,
            ease: EASE_RESSORT,
            stagger: { each: 0.015, from: "end" },
          }),
        );
      });

      racine.querySelectorAll<HTMLElement>("[data-lignes]").forEach((liste) => {
        if (dejaVu(liste)) return;
        // L'opacité seule, pas `autoAlpha` : une ligne cachée par `visibility`
        // sortirait de l'ordre du clavier tant qu'on n'a pas défilé jusqu'à elle.
        const lignes = Array.from(liste.children);
        gsap.set(lignes, { y: "1.5em", opacity: 0 });
        const jouer = () =>
          gsap.to(lignes, { y: 0, opacity: 1, duration: 0.85, ease: EASE_RESSORT, stagger: 0.08 });
        const declencheur = auDefilement(liste, jouer);
        // Au clavier, le focus arrive parfois avant le défilement : la liste apparaît aussitôt.
        liste.addEventListener("focusin", () => { declencheur.kill(); jouer(); }, { once: true });
      });

      racine.querySelectorAll<HTMLElement>("[data-cartes]").forEach((groupe) => {
        if (dejaVu(groupe)) return;
        const cartes = groupe.querySelectorAll("[data-carte]");
        gsap.set(cartes, {
          transformPerspective: 1200,
          x: "5em",
          z: "20em",
          rotateY: -30,
          scale: 0.75,
          autoAlpha: 0,
        });
        auDefilement(groupe, () =>
          gsap.to(cartes, {
            x: 0,
            z: 0,
            rotateY: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 0.85,
            ease: EASE_RESSORT,
            stagger: { amount: 0.2 },
          }),
        );
      });
    },
    { scope },
  );
};
