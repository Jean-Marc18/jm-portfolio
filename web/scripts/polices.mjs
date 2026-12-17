// Télécharge General Sans depuis l'archive officielle de Fontshare, avant `next dev` et `next build`.
//
// La licence de General Sans (ITF Free Font License 2.0) autorise l'auto-hébergement sur
// son propre site, mais interdit de mettre le fichier à disposition dans un dépôt public,
// et interdit toute modification (sous-ensemble, conversion). Le fichier n'est donc jamais
// versionné : ce script l'extrait tel quel de l'archive, vérifie son empreinte, puis l'écrit
// dans app/fonts/fontshare/, que git ignore. Spec 0001, AC-4.
//
// Node pur, sans dépendance. Quitte en code 1, avec un message, sur tout échec : le build
// ne se replie jamais en silence sur une autre police.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateRawSync } from "node:zlib";

const ADRESSE = "https://api.fontshare.com/v2/fonts/download/general-sans";
const ENTREE = "GeneralSans_Complete/Fonts/WEB/fonts/GeneralSans-Variable.woff2";
// Empreinte du fichier extrait (pas de l'archive, qui change à chaque téléchargement),
// relevée le 17/12/2026.
const EMPREINTE = "49d3fbd2f1bcc9850d8d939cabf107d6ade508ce08419fca466b06879e4a0a8e";
const ATTENTES = [1000, 3000];

const racineWeb = join(dirname(fileURLToPath(import.meta.url)), "..");
const cible = join(racineWeb, "app", "fonts", "fontshare", "GeneralSans-Variable.woff2");

class EchecPolice extends Error {}

const sha256 = (octets) => createHash("sha256").update(octets).digest("hex");
const attendre = (ms) => new Promise((r) => setTimeout(r, ms));

async function telecharger() {
  let derniere;
  for (let essai = 0; essai <= ATTENTES.length; essai++) {
    if (essai > 0) await attendre(ATTENTES[essai - 1]);
    try {
      const res = await fetch(ADRESSE, { redirect: "follow", signal: AbortSignal.timeout(20000) });
      if (!res.ok) throw new Error(`réponse HTTP ${res.status}`);
      const type = res.headers.get("content-type") ?? "";
      if (type.includes("text/html")) throw new Error(`page HTML reçue au lieu d'une archive (${type})`);
      return Buffer.from(await res.arrayBuffer());
    } catch (erreur) {
      derniere = erreur;
      console.warn(`[polices] tentative ${essai + 1} sur ${ATTENTES.length + 1} échouée : ${erreur.message}`);
    }
  }
  throw new EchecPolice(
    `le téléchargement de General Sans a échoué après ${ATTENTES.length + 1} tentatives (${derniere?.message}).\n` +
      `Vérifie l'accès à api.fontshare.com, puis relance la commande.`,
  );
}

/** Extrait une entrée d'une archive ZIP en lisant son répertoire central. */
function extraire(archive, nom) {
  // Fin du répertoire central : cherchée depuis la fin, après un commentaire éventuel.
  const minimum = Math.max(0, archive.length - 22 - 0xffff);
  let fin = -1;
  for (let i = archive.length - 22; i >= minimum; i--) {
    if (archive.readUInt32LE(i) === 0x06054b50) { fin = i; break; }
  }
  if (fin < 0) throw new EchecPolice("l'archive téléchargée n'est pas un ZIP lisible.");
  const nombre = archive.readUInt16LE(fin + 10);
  const debut = archive.readUInt32LE(fin + 16);
  if (nombre === 0xffff || debut === 0xffffffff) throw new EchecPolice("archive ZIP64, format refusé.");

  let p = debut;
  for (let n = 0; n < nombre; n++) {
    if (archive.readUInt32LE(p) !== 0x02014b50) throw new EchecPolice("répertoire central de l'archive illisible.");
    const drapeaux = archive.readUInt16LE(p + 8);
    const methode = archive.readUInt16LE(p + 10);
    const tailleCompressee = archive.readUInt32LE(p + 20);
    const taille = archive.readUInt32LE(p + 24);
    const longNom = archive.readUInt16LE(p + 28);
    const longExtra = archive.readUInt16LE(p + 30);
    const longCommentaire = archive.readUInt16LE(p + 32);
    const enTeteLocal = archive.readUInt32LE(p + 42);
    const entree = archive.toString("utf8", p + 46, p + 46 + longNom);
    p += 46 + longNom + longExtra + longCommentaire;
    if (entree !== nom) continue;

    if (drapeaux & 1) throw new EchecPolice("entrée chiffrée, format refusé.");
    if (tailleCompressee === 0xffffffff || taille === 0xffffffff) throw new EchecPolice("entrée ZIP64, format refusé.");
    if (archive.readUInt32LE(enTeteLocal) !== 0x04034b50) throw new EchecPolice("en-tête local de l'entrée illisible.");
    const donnees = enTeteLocal + 30 + archive.readUInt16LE(enTeteLocal + 26) + archive.readUInt16LE(enTeteLocal + 28);
    const brut = archive.subarray(donnees, donnees + tailleCompressee);
    let fichier;
    if (methode === 0) fichier = Buffer.from(brut);
    else if (methode === 8) fichier = inflateRawSync(brut);
    else throw new EchecPolice(`méthode de compression ${methode} refusée.`);
    if (fichier.length !== taille) throw new EchecPolice("taille de l'entrée extraite incohérente.");
    return fichier;
  }
  throw new EchecPolice(`l'archive ne contient plus ${nom}. Fontshare a changé son archive.`);
}

async function principal() {
  if (existsSync(cible) && sha256(readFileSync(cible)) === EMPREINTE) return;

  console.log("[polices] téléchargement de General Sans depuis Fontshare…");
  const fichier = extraire(await telecharger(), ENTREE);
  const empreinte = sha256(fichier);
  if (empreinte !== EMPREINTE) {
    throw new EchecPolice(
      `l'empreinte de GeneralSans-Variable.woff2 a changé (${empreinte}).\n` +
        `Fontshare a publié une autre version. Avant de changer la constante EMPREINTE de ce script, ` +
        `relis la licence de l'archive (License/FFL.txt) et vérifie la nouvelle police sur le site.`,
    );
  }
  mkdirSync(dirname(cible), { recursive: true });
  writeFileSync(cible, fichier);
  console.log(`[polices] General Sans vérifiée et écrite dans ${relative(racineWeb, cible)}.`);
}

try {
  await principal();
} catch (erreur) {
  const message = erreur instanceof EchecPolice ? erreur.message : `erreur inattendue : ${erreur.stack ?? erreur}`;
  console.error(`[polices] Échec : ${message}`);
  process.exit(1);
}
