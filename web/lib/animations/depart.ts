"use client";

import { prefersReducedMotion } from "@/lib/gsap";
import { getCoverRemainingDelay, introSautee } from "./cover";

/**
 * Le départ commun des intros de page (spec 0003) : `null` quand elles doivent se
 * poser dans leur état final (moins d'animation, ou arrivée par le carrousel),
 * sinon l'instant de départ en secondes, après le préchargeur s'il joue encore.
 */
export const departIntro = (): number | null => {
  if (prefersReducedMotion() || introSautee()) return null;
  const couverture = getCoverRemainingDelay();
  return couverture > 0 ? couverture : 0.1;
};
