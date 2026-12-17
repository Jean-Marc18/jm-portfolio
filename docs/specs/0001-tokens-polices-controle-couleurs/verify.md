# Verify: tokens, polices et contrôle des couleurs · spec 0001 · updated 2026-12-17

_Steps derived from spec 0001 acceptance criteria. `/check verify` runs these; `/test` locks the durable ones._

## UI / manual

- [x] Créer une page d'essai locale, non versionnée (`web/app/essai-typo/page.tsx`), qui applique les neuf classes `type-*` et `type-title-xl italic`, avec le nom sur deux lignes comme sur l'écran approuvé → mêmes largeurs et hauteurs que le CSS de `docs/design/directions/e-da-slush/style.css`, à 1440 et à 390 px → AC-2
- [x] Sur cette page, en production locale (`npm run build`, puis `npx next start`), panneau Réseau → aucune requête vers `fonts.googleapis.com`, `fonts.gstatic.com` ni `fontshare.com` ; Archivo et General Sans figurent dans les `<link rel="preload" as="font">` → AC-3
- [x] Même page, panneau Performance, connexion « Fast 4G », cache vide → décalage dû aux polices au plus 0,05 (mesuré : 0,004 à 1440 px, 0 à 390 px) ; cache plein → 0 → AC-3
- [x] Même page, polices bloquées (`*.woff2`) → les titres s'affichent en Arial Narrow (repli condensé), pas en Arial, avec le même nombre de lignes → AC-3
- [x] Rendu du courriel (`ContactEmail` avec ses `PreviewProps`) → bandeau noir, logo blanc, carte blanche, encadré et pastille `surface-tint` avec filet noir de 2 px, bouton noir à texte blanc, filet de séparation contenu dans la carte, aucune police web → AC-5
- [ ] `npm --prefix web run email`, page `ContactEmail` → l’aperçu s’affiche (échoue au 17/12/2026 : « Incompatible React versions », react 19.3.0 contre react-dom 19.2.6 dans `web/package-lock.json`, désaccord antérieur à la feature) → AC-5
- [x] Les six pages (`/`, `/travaux`, `/services`, `/a-propos`, `/contact`, `/projets/ciblea`), en FR et en EN (cookie `jmk-locale`), à 1440 et à 390 px, mouvement réduit, capturées avant et après la feature → aucun pixel différent → AC-7

## Commands

- [x] `rm -rf web/app/fonts/fontshare && npm --prefix web run build` → « General Sans vérifiée et écrite », build réussi → AC-4
- [x] Copie de `web/scripts/polices.mjs` avec un caractère changé dans `EMPREINTE`, dossier `fontshare/` supprimé → code 1, message sur l'empreinte et la licence, aucun fichier écrit → AC-4
- [x] Copie du script avec une adresse inexistante → trois tentatives, puis code 1 et message « Vérifie l'accès à api.fontshare.com » → AC-4
- [x] `git check-ignore web/app/fonts/fontshare/GeneralSans-Variable.woff2` → ignoré ; `git ls-files | grep -i generalsans` → rien → AC-4
- [x] `grep -c "var(--" web/tailwind.config.ts` et lecture de `web/app/styles/tokens.css` → chaque couleur, espacement, rayon et mouvement de l'en-tête de `DESIGN.md` y figure une fois, sous `--<famille>-<nom>`, valeurs identiques → AC-1
- [x] `node .github/scripts/design.mjs` → plus rien dans `tokens.css`, `tailwind.config.ts`, `palette.ts`, `layout.tsx` ni `emails/` ; restent `globals.css`, les pages et le cadre (87 au 17/12/2026) → AC-5, AC-6
- [x] `diff .github/scripts/design.mjs <kit>/templates/.github/scripts/design.mjs` → identiques → AC-6
- [x] `npm run verify` à la racine → build du site et du Studio réussis → AC-7

## Value sourcing

- [x] Chaque valeur de `tokens.css` et de `palette.ts` comparée à l'en-tête YAML de `DESIGN.md` (une valeur changée dans `DESIGN.md` doit faire apparaître l'écart) → AC-1, AC-5
- [x] Le `linear()` de `--motion-flip-easing` identique à celui de la section « Motion » de `DESIGN.md` ; dans un navigateur sans `linear()`, la variable vaut le `cubic-bezier` de l'en-tête → AC-1
- [x] Minimum, vw et maximum de chaque `type-*` comparés à la prose « Typography » et à `style.css` des écrans approuvés, en mesurant à 390, 1440 et 1920 px (au-delà du maximum) → AC-2
- [x] L'empreinte du fichier écrit (`sha256sum`) égale à la constante du script → AC-4

## Acceptance-criteria coverage

- AC-1 : lecture de `tokens.css` et du thème, comparaison à `DESIGN.md`, ressort exact
- AC-2 : page d'essai comparée aux écrans approuvés, tailles fluides aux trois largeurs
- AC-3 : réseau, préchargement, décalage cache vide et cache plein, repli bloqué
- AC-4 : build propre, empreinte fausse, adresse en échec, fichier ignoré
- AC-5 : rendu du courriel, aperçu `npm run email`, `design.mjs` sur `emails/`
- AC-6 : `design.mjs` du kit, liste des écarts restants
- AC-7 : six pages avant et après, `npm run verify`
