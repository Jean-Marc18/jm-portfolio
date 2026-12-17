// Un lien interne passe par `PageLink`, qui porte le type du carrousel (spec 0002).
// Ce contrôle échoue si `next/link` est importé ailleurs : un lien oublié
// changerait de page sans carrousel, en silence.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const racine = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const dossiers = ["app", "components", "lib"];
const permis = new Set(["components/ui/PageLink.tsx", "components/ui/PillAttente.tsx"]);
const importLink = /from\s+["']next\/link["']/;
const importDefaut = /import\s+\w+\s*(,\s*\{[^}]*\})?\s+from\s+["']next\/link["']/;

const fautifs = [];
const parcourir = (dossier) => {
  for (const nom of readdirSync(dossier)) {
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) parcourir(chemin);
    else if (/\.(tsx?|jsx?)$/.test(nom)) {
      const rel = relative(racine, chemin).split(sep).join("/");
      const texte = readFileSync(chemin, "utf8");
      if (!importLink.test(texte)) continue;
      // `PillAttente` n'importe que le hook `useLinkStatus`, pas le composant.
      if (permis.has(rel) && (rel === "components/ui/PageLink.tsx" || !importDefaut.test(texte))) continue;
      fautifs.push(rel);
    }
  }
};
for (const d of dossiers) parcourir(join(racine, d));

if (fautifs.length) {
  console.error("Ces fichiers importent next/link au lieu de PageLink (spec 0002) :");
  for (const f of fautifs) console.error("  " + f);
  process.exit(1);
}
console.log("Liens internes : tous passent par PageLink.");
