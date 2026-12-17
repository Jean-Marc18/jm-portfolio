"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Locale } from "@/lib/i18n/dictionaries";

/** Chaque langue s'écrit dans sa propre langue, quelle que soit celle de la page. */
const LABELS: Record<Locale, { name: string; lang: Locale }> = {
  fr: { name: "Français", lang: "fr" },
  en: { name: "English", lang: "en" },
};

/**
 * Le choix de la langue, dans le pied de page. La première visite suit la langue
 * du navigateur (layout.tsx) ; ce choix l'emporte ensuite, gardé dans un cookie.
 */
const LanguageSwitch = () => {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div className="site-lang" role="group" aria-label={t.footer.language}>
      {(Object.keys(LABELS) as Locale[]).map((l) => (
        <button
          key={l}
          type="button"
          lang={LABELS[l].lang}
          onClick={() => setLocale(l)}
          aria-pressed={locale === l}
        >
          {LABELS[l].name}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitch;
