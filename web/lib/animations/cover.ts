"use client";

/**
 * Shared coordinator so the Preloader can tell hero intros to wait until the
 * cover is gone, otherwise the animations play underneath and the user never
 * sees them. The page carousel (spec 0002) works the other way round: the page
 * that arrives is already complete, so its intros skip to their final state.
 */

let coverExpiryMs: number | null = null;

export const reserveCover = (durationSec: number) => {
  const expiry = Date.now() + durationSec * 1000;
  if (coverExpiryMs === null || expiry > coverExpiryMs) {
    coverExpiryMs = expiry;
  }
};

export const releaseCover = () => {
  coverExpiryMs = null;
};

export const getCoverRemainingDelay = (): number => {
  if (coverExpiryMs === null) return 0;
  const remaining = (coverExpiryMs - Date.now()) / 1000;
  if (remaining <= 0.05) {
    coverExpiryMs = null;
    return 0;
  }
  return remaining;
};

/* ── Le carrousel entre les pages (spec 0002) ───────────────────────────── */

let arriveeExpiryMs: number | null = null;

/** Une page arrive par le carrousel : pendant `durationSec`, les intros qui
    démarrent se posent directement dans leur état final. */
export const marquerArrivee = (durationSec: number) => {
  arriveeExpiryMs = Date.now() + durationSec * 1000;
};

/** Vrai tant que la page arrive par le carrousel : l'intro ne joue pas. */
export const introSautee = (): boolean => {
  if (arriveeExpiryMs === null) return false;
  if (Date.now() > arriveeExpiryMs) {
    arriveeExpiryMs = null;
    return false;
  }
  return true;
};
