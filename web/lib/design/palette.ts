/**
 * Les couleurs de DESIGN.md, sous leurs propres noms (spec 0001, AC-5).
 * Copie de app/styles/tokens.css pour ce qui ne lit pas de variables CSS,
 * comme le courriel de contact (React Email écrit les styles en ligne).
 * Une valeur ne change ici qu'après avoir changé dans l'en-tête de DESIGN.md.
 */
export const palette = {
  primary: "#000000",
  "on-primary": "#FFFFFF",
  background: "#000000",
  "on-background": "#FFFFFF",
  "on-background-muted": "#C8C8D0",
  surface: "#FFFFFF",
  "surface-tint": "#DCEEFF",
  text: "#000000",
  "text-muted": "#4A4A55",
  border: "#000000",
  accent: {
    blue: "#4DA2FF",
    yellow: "#FFD731",
    lavender: "#E9CCFF",
    green: "#55DB9C",
    orange: "#FB4903",
    violet: "#5C4ADE",
  },
  "on-accent": "#000000",
  "on-violet": "#FFFFFF",
} as const;
