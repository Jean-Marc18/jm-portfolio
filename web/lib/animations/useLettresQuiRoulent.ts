"use client";

import { type RefObject } from "react";
import { EASE_RESSORT, gsap, SplitText, useGSAP } from "@/lib/gsap";
import { departIntro } from "./depart";

/**
 * Les lettres qui roulent comme une machine à sous (spec 0003, AC-3) : chaque
 * lettre de `[data-lettres]` monte depuis le bas de sa fenêtre, l'une après
 * l'autre, avec le ressort. SplitText pose `aria-label` sur le titre et cache les
 * lettres aux lecteurs d'écran ; le découpage est défait au démontage.
 */
export const useLettresQuiRoulent = (scope: RefObject<HTMLElement | null>) => {
  useGSAP(
    () => {
      const titre = scope.current?.querySelector<HTMLElement>("[data-lettres]");
      const depart = departIntro();
      if (!titre || depart === null) return;

      const decoupe = SplitText.create(titre, { type: "chars", mask: "chars" });
      gsap.fromTo(
        decoupe.chars,
        { yPercent: 100 },
        { yPercent: 0, duration: 1.1, ease: EASE_RESSORT, stagger: 0.05, delay: depart },
      );
    },
    { scope },
  );
};
