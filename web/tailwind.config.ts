import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const PILE_DISPLAY = ["var(--font-archivo)", "Arial Narrow", "Impact", "sans-serif"] as const;
const PILE_BODY = ["var(--font-general-sans)", "Arial", "sans-serif"] as const;
const pile = (polices: readonly string[]) =>
  polices.map((p) => (p.includes(" ") && !p.startsWith("var(") ? `"${p}"` : p)).join(", ");

// Les neuf styles de texte de DESIGN.md (spec 0001, AC-2). Tailles fluides entre le
// minimum et le maximum de la prose « Typography » ; valeurs en vw des écrans approuvés.
// Archivo à 62 % de largeur : Tailwind 3 n'a pas d'utilitaire pour font-stretch.
const titre = (taille: string, interlignage: string) => ({
  fontFamily: pile(PILE_DISPLAY),
  fontSize: taille,
  fontWeight: "900",
  lineHeight: interlignage,
  fontStretch: "62%",
  letterSpacing: "-0.005em",
  textTransform: "uppercase",
});
const texte = (taille: string, graisse: string, interlignage: string, lettres?: string) => ({
  fontFamily: pile(PILE_BODY),
  fontSize: taille,
  fontWeight: graisse,
  lineHeight: interlignage,
  ...(lettres ? { letterSpacing: lettres, textTransform: "uppercase" } : {}),
});
const stylesDeTexte = plugin(({ addUtilities }) => {
  addUtilities({
    ".type-display": titre("clamp(64px, 17vw, 290px)", "0.8"),
    ".type-title-xl": titre("clamp(54px, 9vw, 150px)", "0.86"),
    ".type-project-name": titre("clamp(44px, 7.5vw, 124px)", "0.86"),
    ".type-title": titre("clamp(48px, 7vw, 104px)", "0.86"),
    ".type-stat": titre("clamp(38px, 4.4vw, 72px)", "0.86"),
    ".type-lede": texte("clamp(22px, 2.4vw, 34px)", "500", "1.15"),
    ".type-body": texte("18px", "400", "1.5"),
    ".type-action": texte("14px", "600", "1", "0.02em"),
    ".type-action-lg": texte("15px", "600", "1", "0.02em"),
    ".type-action-sm": texte("12px", "600", "1", "0.02em"),
    ".type-small": texte("15px", "400", "1.5"),
    ".type-label": texte("11px", "700", "1", "0.04em"),
  });
});

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      // Tokens de DESIGN.md, lus dans app/styles/tokens.css (spec 0001, AC-1).
      colors: {
        primary: "var(--color-primary)",
        "on-primary": "var(--color-on-primary)",
        background: "var(--color-background)",
        "on-background": "var(--color-on-background)",
        "on-background-muted": "var(--color-on-background-muted)",
        surface: "var(--color-surface)",
        "surface-tint": "var(--color-surface-tint)",
        text: "var(--color-text)",
        "text-muted": "var(--color-text-muted)",
        border: "var(--color-border)",
        accent: {
          blue: "var(--color-accent-blue)",
          yellow: "var(--color-accent-yellow)",
          lavender: "var(--color-accent-lavender)",
          green: "var(--color-accent-green)",
          orange: "var(--color-accent-orange)",
          violet: "var(--color-accent-violet)",
        },
        "on-accent": "var(--color-on-accent)",
        "on-violet": "var(--color-on-violet)",
      },
      spacing: {
        "page-margin": "var(--space-page-margin)",
        xs: "var(--space-xs)",
        sm: "var(--space-sm)",
        md: "var(--space-md)",
        lg: "var(--space-lg)",
        xl: "var(--space-xl)",
        section: "var(--space-section)",
      },
      borderRadius: {
        media: "var(--radius-media)",
        tile: "var(--radius-tile)",
        card: "var(--radius-card)",
        full: "var(--radius-full)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      fontFamily: {
        sans: [
          "var(--font-geist)",
          "var(--font-jakarta)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        labil: ["Labil Grotesk", "var(--font-geist)", "sans-serif"],
        labilBold: ["Labil Grotesk Bold", "var(--font-geist)", "sans-serif"],
        // Polices de la direction, avec les replis des écrans approuvés.
        display: [...PILE_DISPLAY],
        body: [...PILE_BODY],
      },
    },
  },
  plugins: [require("tailwindcss-animate"), stylesDeTexte],
} satisfies Config;

export default config;
