"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

/** Les deux courbes de DESIGN.md (« Motion ») : « net » pour ce qui se déplace,
    « ressort » pour ce qui arrive, aux points exacts du ressort de la maquette. */
export const EASE_NET = "net";
export const EASE_RESSORT = "ressort";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, useGSAP);
  CustomEase.create(EASE_NET, "0.65, 0.05, 0, 1");
  CustomEase.create(
    EASE_RESSORT,
    "M0,0 L0.076,0.5737 L0.1187,0.8382 L0.1419,0.9463 L0.1654,1.0292 L0.1897,1.0886 L0.2153,1.1258 L0.2448,1.1424 L0.2786,1.1366 L0.3101,1.1165 L0.3862,1.0507 L0.4699,0.9995 L0.5877,0.9842 L0.8126,1.0011 L1,1",
  );
}

/** Honour user's reduced-motion preference. */
export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Default easing + duration tokens for the portfolio. */
export const motion = {
  ease: {
    out: "power3.out",
    inOut: "power2.inOut",
    spring: "back.out(1.4)",
  },
  duration: {
    fast: 0.4,
    base: 0.7,
    slow: 1.1,
  },
} as const;

export { gsap, ScrollTrigger, SplitText, useGSAP };
