"use client";

import { useId } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Locale } from "@/lib/i18n/dictionaries";

// Les couleurs officielles des deux drapeaux : elles appartiennent aux drapeaux,
// pas à la palette du site.
const FLAG = {
  blueFr: "#002654", // design-exception: couleur officielle du drapeau français
  redFr: "#CE1126", // design-exception: couleur officielle du drapeau français
  blueUk: "#012169", // design-exception: couleur officielle du drapeau britannique
  redUk: "#C8102E", // design-exception: couleur officielle du drapeau britannique
  white: "var(--color-surface)",
};

const FlagFr = () => (
  <svg viewBox="0 0 3 2" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="1" height="2" fill={FLAG.blueFr} />
    <rect x="1" width="1" height="2" fill={FLAG.white} />
    <rect x="2" width="1" height="2" fill={FLAG.redFr} />
  </svg>
);

const FlagUk = () => {
  const clip = useId();
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <clipPath id={clip}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <path d="M0,0 v30 h60 v-30 z" fill={FLAG.blueUk} />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke={FLAG.white} strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${clip})`} stroke={FLAG.redUk} strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke={FLAG.white} strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke={FLAG.redUk} strokeWidth="6" />
    </svg>
  );
};

const FLAGS: Record<Locale, () => React.JSX.Element> = { fr: FlagFr, en: FlagUk };

/**
 * Le choix de la langue, dans la navigation : un rond au drapeau de l'autre langue
 * (britannique sur la page française, français sur la page anglaise). La première
 * visite suit la langue du navigateur (layout.tsx) ; ce choix l'emporte ensuite,
 * gardé dans un cookie.
 */
const LanguageSwitch = () => {
  const { locale, setLocale, t } = useLanguage();
  const other: Locale = locale === "fr" ? "en" : "fr";
  const Flag = FLAGS[other];

  return (
    <button
      type="button"
      className="site-nav__round site-nav__lang"
      data-lang={other}
      onClick={() => setLocale(other)}
      aria-label={t.nav.switchLanguage}
    >
      <Flag />
    </button>
  );
};

export default LanguageSwitch;
