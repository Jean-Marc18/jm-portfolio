"use client";

import { useSyncExternalStore } from "react";

// Un seul interrupteur pour tout ce qui défile en boucle (la bande du haut, les
// tuiles du pied) : WCAG 2.2.2 demande de pouvoir arrêter un mouvement qui dure.
let paused = false;
const listeners = new Set<() => void>();

export const setMarqueePaused = (value: boolean) => {
  paused = value;
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const useMarqueePaused = () =>
  useSyncExternalStore(subscribe, () => paused, () => false);
