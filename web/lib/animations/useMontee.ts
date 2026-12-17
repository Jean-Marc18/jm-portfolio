"use client";

import { type RefObject } from "react";
import { EASE_RESSORT, gsap, useGSAP } from "@/lib/gsap";
import { departIntro } from "./depart";

/**
 * La montée (spec 0003, AC-3) : les `[data-monte]` de la zone montent de 3em en
 * apparaissant, l'un après l'autre. `apres` : le décalage après le départ de
 * l'intro, 0,6 s derrière des lettres qui roulent, 0,4 s sinon. L'état caché
 * n'est posé qu'ici, juste avant de jouer : sans script, tout reste visible ; et
 * par l'opacité seule, pour que les boutons restent atteignables au clavier.
 */
export const useMontee = (
  scope: RefObject<HTMLElement | null>,
  { apres = 0.4 }: { apres?: number } = {},
) => {
  useGSAP(
    () => {
      const elements = scope.current?.querySelectorAll<HTMLElement>("[data-monte]");
      const depart = departIntro();
      if (!elements?.length || depart === null) return;

      gsap.fromTo(
        elements,
        { y: "3em", opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: EASE_RESSORT, stagger: 0.1, delay: depart + apres },
      );
    },
    { scope },
  );
};
