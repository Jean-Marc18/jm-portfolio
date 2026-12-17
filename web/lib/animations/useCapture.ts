"use client";

import { type RefObject } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

/**
 * La capture qui suit le curseur (spec 0003, AC-6) : chaque `[data-capture]` de
 * la zone suit, à l'horizontale, le pointeur dans son parent, bornée à sa
 * largeur et décalée de 28 px. Seulement sur un écran à pointeur fin qui survole,
 * sans préférence pour moins d'animation ; la zone reçoit alors `data-capture-suit`
 * pour que le CSS place les captures à l'origine.
 */
export const useCapture = (scope: RefObject<HTMLElement | null>, deps: unknown[] = []) => {
  useGSAP(
    () => {
      const racine = scope.current;
      if (
        !racine ||
        prefersReducedMotion() ||
        !matchMedia("(hover: hover) and (pointer: fine)").matches
      ) {
        return;
      }
      racine.setAttribute("data-capture-suit", "");
      const nettoyages: (() => void)[] = [];

      racine.querySelectorAll<HTMLElement>("[data-capture]").forEach((capture) => {
        const zone = capture.parentElement;
        if (!zone) return;
        gsap.set(capture, { yPercent: -100 });
        const place = (e: PointerEvent): [number, number] => {
          const r = zone.getBoundingClientRect();
          return [gsap.utils.clamp(0, r.width - capture.offsetWidth, e.clientX - r.left + 28), -6];
        };
        const versX = gsap.quickTo(capture, "x", { duration: 0.6, ease: "power3" });
        const versY = gsap.quickTo(capture, "y", { duration: 0.6, ease: "power3" });
        const entrer = (e: PointerEvent) => {
          const [x, y] = place(e);
          gsap.set(capture, { x, y });
        };
        const bouger = (e: PointerEvent) => {
          const [x, y] = place(e);
          versX(x);
          versY(y);
        };
        zone.addEventListener("pointerenter", entrer);
        zone.addEventListener("pointermove", bouger);
        nettoyages.push(() => {
          zone.removeEventListener("pointerenter", entrer);
          zone.removeEventListener("pointermove", bouger);
        });
      });

      return () => {
        nettoyages.forEach((n) => n());
        racine.removeAttribute("data-capture-suit");
      };
    },
    { scope, dependencies: deps },
  );
};
