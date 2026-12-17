#!/usr/bin/env node
/**
 * Contrôle design Maedow Flow (MF-018) : aucune couleur hors de DESIGN.md.
 *
 *   node .github/scripts/design.mjs [--racine <dossier>]
 *
 * La palette, ce sont les couleurs écrites dans l'en-tête YAML de DESIGN.md.
 * Le script lit les fichiers sources du projet et refuse :
 *   - une couleur littérale (#1f5fd1, rgb(), hsl(), oklch()…) absente de la palette ;
 *   - une classe de la palette par défaut de Tailwind (bg-blue-500…), qui
 *     contourne DESIGN.md par construction.
 *
 * Une couleur de la palette écrite en clair passe : le fichier qui déclare les
 * tokens (variables CSS, thème Tailwind) doit bien les écrire une fois. Qu'un
 * écran emploie le token plutôt que sa valeur, c'est la revue qui le voit.
 *
 * Une transparence d'une couleur de la palette passe aussi : rgba(0, 245, 138,
 * 0.2), rgb(0 245 138 / 20%), hsla(…) ou #00f58a33 ne sont que #00f58a moins
 * opaque. Le script le calcule pour l'hexadécimal, rgb() et hsl() ; une autre
 * notation (oklch()…) doit être écrite telle que DESIGN.md la déclare.
 *
 * Une exception se déclare sur la ligne, ou sur la ligne juste au-dessus, avec
 * sa raison : `design-exception: logo de la marque partenaire`. Sans raison,
 * elle est refusée : une exception muette ne se relit pas.
 *
 * Le dossier de /direction, docs/design/, n'est pas lu : les aperçus des
 * directions écartées, les références et la planche montrent des couleurs hors
 * palette par nature, et aucun n'entre dans le produit.
 *
 * Sans DESIGN.md, le script n'a rien à contrôler et le dit.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/** Les fichiers où une couleur se code. */
const EXTENSIONS = new Set([
  ".css", ".scss", ".sass", ".less",
  ".js", ".jsx", ".mjs", ".cjs", ".ts", ".tsx",
  ".vue", ".svelte", ".astro", ".html",
]);

/** Dossiers générés ou tiers : ils ne sont pas le code du projet. */
const IGNORES = new Set(["node_modules", ".git", ".github", ".next", ".nuxt", ".svelte-kit", ".expo", "dist", "build", "out", "coverage", "vendor"]);

/** Dossiers de travail hors du produit, depuis la racine : ceux de /direction. */
const CHEMINS_IGNORES = ["docs/design/"];

// Un champ privé JavaScript (#face = 1, this.#fade(), obj.#cafe) ressemble à
// une couleur ; aucune couleur n'est suivie de « = » ni de « ( ».
const HEX = /(?<![\w&#.$-])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-]|\s*=(?!=)|\s*\()/gi;
const FONCTION = /\b(?:rgba?|hsla?|hwb|oklch|oklab|lch|lab)\([^()]*\)/gi;
const TAILWIND = new RegExp(
  "(?<![\\w-])(?:bg|text|border(?:-[xytrbl])?|ring(?:-offset)?|outline|fill|stroke|from|via|to|decoration|divide|placeholder|caret|accent|shadow)-" +
    "(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-" +
    "(?:50|[1-9]00|950)(?![\\w-])",
  "g",
);
const EXCEPTION = /design-exception\s*:?(.*)$/i;

/** Une couleur sous une forme comparable : #abc et #AABBCC sont la même. */
export function normaliser(couleur) {
  const valeur = couleur.trim().toLowerCase();
  if (valeur.startsWith("#")) {
    let hex = valeur.slice(1);
    if (hex.length <= 4) hex = [...hex].map((c) => c + c).join("");
    if (hex.length === 8 && hex.endsWith("ff")) hex = hex.slice(0, 6);
    return `#${hex}`;
  }
  return valeur.replace(/\s*([(),/])\s*/g, "$1").replace(/\s+/g, " ");
}

/** Un canal rgb() : un nombre de 0 à 255, ou un pourcentage. */
function canalRgb(texte) {
  const m = texte.match(/^(-?[\d.]+)(%?)$/);
  if (!m) return null;
  const valeur = m[2] ? (Number(m[1]) * 255) / 100 : Number(m[1]);
  return Number.isFinite(valeur) ? Math.round(Math.min(255, Math.max(0, valeur))) : null;
}

/** Une teinte hsl() en degrés, l'unité facultative. */
function teinte(texte) {
  const m = texte.match(/^(-?[\d.]+)(deg)?$/);
  return m && Number.isFinite(Number(m[1])) ? ((Number(m[1]) % 360) + 360) % 360 : null;
}

/** Une saturation ou une luminosité hsl(), ramenée entre 0 et 1. */
function part(texte) {
  const m = texte.match(/^([\d.]+)%?$/);
  return m && Number.isFinite(Number(m[1])) ? Math.min(1, Math.max(0, Number(m[1]) / 100)) : null;
}

/**
 * La couleur opaque d'une couleur, en hexadécimal sur 6 chiffres, sa
 * transparence retirée : rgba(0, 245, 138, 0.2) donne #00f58a. Null pour une
 * notation que le script ne calcule pas, ou une valeur qu'il ne sait pas lire.
 */
export function opaque(couleur) {
  const valeur = couleur.trim().toLowerCase();
  if (valeur.startsWith("#")) {
    let hex = valeur.slice(1);
    if (hex.length <= 4) hex = [...hex].map((c) => c + c).join("");
    return /^[0-9a-f]{6}([0-9a-f]{2})?$/.test(hex) ? `#${hex.slice(0, 6)}` : null;
  }
  const m = valeur.match(/^(rgba?|hsla?)\(([^()]*)\)$/);
  if (!m) return null;
  // Virgules ou espaces ; la transparence vient en quatrième, ou après « / ».
  const parties = m[2].split("/")[0].split(/[\s,]+/).filter(Boolean).slice(0, 3);
  if (parties.length !== 3) return null;
  let rgb;
  if (m[1].startsWith("rgb")) rgb = parties.map(canalRgb);
  else {
    const [h, s, l] = [teinte(parties[0]), part(parties[1]), part(parties[2])];
    if ([h, s, l].includes(null)) return null;
    const k = (n) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    rgb = [0, 8, 4].map((n) => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)))));
  }
  return rgb.includes(null) ? null : `#${rgb.map((n) => n.toString(16).padStart(2, "0")).join("")}`;
}

/** Les couleurs littérales d'un texte, telles qu'écrites. */
function couleursLitterales(texte) {
  const fonctions = (texte.match(FONCTION) ?? []).filter((f) => /\(\s*[-+.\d]/.test(f));
  return [...(texte.match(HEX) ?? []), ...fonctions];
}

/** La palette : les couleurs de l'en-tête YAML de DESIGN.md. */
export function paletteDe(design) {
  const entete = design.replace(/^\uFEFF/, "").match(/^---\r?\n([\s\S]*?)\r?\n---\s*(?:\r?\n|$)/);
  if (!entete) return new Set();
  // Les commentaires YAML ne déclarent rien.
  const yaml = entete[1].replace(/(^|\s)#\s.*$/gm, "$1");
  return new Set(couleursLitterales(yaml).map(normaliser));
}

/** Les écarts d'un fichier : une entrée par couleur refusée. */
export function constater(texte, palette) {
  const lignes = texte.split(/\r?\n/);
  const ecarts = [];
  // Les couleurs opaques de la palette, quelle que soit leur notation.
  const bases = new Set([...palette].map(opaque).filter(Boolean));
  const admise = (c) => palette.has(normaliser(c)) || bases.has(opaque(c));
  lignes.forEach((ligne, i) => {
    const trouvees = [
      ...couleursLitterales(ligne).filter((c) => !admise(c)).map((c) => ({ valeur: c, motif: "absente de DESIGN.md" })),
      ...(ligne.match(TAILWIND) ?? []).map((c) => ({ valeur: c, motif: "palette par défaut de Tailwind, hors DESIGN.md" })),
    ];
    if (!trouvees.length) return;
    const exception = (ligne.match(EXCEPTION) ?? (i > 0 ? lignes[i - 1].match(EXCEPTION) : null))?.[1];
    const raison = exception?.replace(/\*\/|-->|\}/g, "").trim();
    if (raison) return;
    for (const { valeur, motif } of trouvees) {
      ecarts.push({ ligne: i + 1, valeur, motif: exception !== undefined ? "exception sans raison" : motif });
    }
  });
  return ecarts;
}

function fichiersDuDepot(racine) {
  try {
    const sortie = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard"], {
      cwd: racine,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      maxBuffer: 64 * 1024 * 1024,
    });
    return sortie.split("\n").filter(Boolean);
  } catch {
    return null;
  }
}

function fichiersDuDossier(racine, dossier = racine, liste = []) {
  for (const entree of readdirSync(dossier, { withFileTypes: true })) {
    if (IGNORES.has(entree.name)) continue;
    const chemin = join(dossier, entree.name);
    if (entree.isDirectory()) fichiersDuDossier(racine, chemin, liste);
    else liste.push(relative(racine, chemin).split("\\").join("/"));
  }
  return liste;
}

const estSource = (chemin) =>
  EXTENSIONS.has(extname(chemin).toLowerCase()) &&
  !/\.min\.[a-z]+$/i.test(chemin) &&
  !CHEMINS_IGNORES.some((dossier) => chemin.startsWith(dossier)) &&
  !chemin.split("/").some((segment) => IGNORES.has(segment));

/** Contrôle un projet. Rend null sans DESIGN.md, sinon la liste des écarts. */
export function controlerProjet(racine) {
  const design = join(racine, "DESIGN.md");
  if (!existsSync(design)) return null;
  const palette = paletteDe(readFileSync(design, "utf8"));
  const ecarts = [];
  for (const fichier of (fichiersDuDepot(racine) ?? fichiersDuDossier(racine)).filter(estSource)) {
    const chemin = join(racine, fichier);
    if (!existsSync(chemin)) continue;
    for (const ecart of constater(readFileSync(chemin, "utf8"), palette)) ecarts.push({ fichier, ...ecart });
  }
  return ecarts;
}

function principal() {
  const index = process.argv.indexOf("--racine");
  const racine = resolve(index > -1 ? process.argv[index + 1] : ".");
  const ecarts = controlerProjet(racine);
  if (ecarts === null) {
    console.log("Pas de DESIGN.md : aucune couleur à contrôler (MF-018).");
    return;
  }
  if (!ecarts.length) {
    console.log("Couleurs conformes : toutes viennent de DESIGN.md (MF-018).");
    return;
  }
  for (const e of ecarts) console.error(`${e.fichier}:${e.ligne} : ${e.valeur} (${e.motif})`);
  console.error(
    `\n${ecarts.length} couleur(s) hors de DESIGN.md (MF-018). Emploie le token qui convient ; ` +
      "si la couleur manque vraiment, ajoute-la à DESIGN.md sur sa propre branche ; " +
      "pour un cas à part (logo d'un tiers…), écris `design-exception: <raison>` sur la ligne ou juste au-dessus.",
  );
  process.exitCode = 1;
}

const lanceDirectement =
  process.argv[1] && resolve(process.argv[1]).toLowerCase() === fileURLToPath(import.meta.url).toLowerCase();
if (lanceDirectement) principal();
