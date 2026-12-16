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
 * Une exception se déclare sur la ligne, ou sur la ligne juste au-dessus, avec
 * sa raison : `design-exception: logo de la marque partenaire`. Sans raison,
 * elle est refusée : une exception muette ne se relit pas.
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
  lignes.forEach((ligne, i) => {
    const trouvees = [
      ...couleursLitterales(ligne).filter((c) => !palette.has(normaliser(c))).map((c) => ({ valeur: c, motif: "absente de DESIGN.md" })),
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
