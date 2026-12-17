# 0001. Tokens, polices et contrôle des couleurs de la refonte

**Date**: 2026-12-17
**Status**: In Progress

## Summary

Cette spec fait entrer dans le code les valeurs de `DESIGN.md` (couleurs, espacements, rayons, mouvement, styles de texte), sous les mêmes noms, et charge les deux polices de la direction : Archivo pour les titres, General Sans pour le texte. Les pages actuelles continuent de s'afficher comme avant : l'ancien système reste en place jusqu'à ce que chaque page soit migrée, puis la recette le retire. General Sans ne peut pas être versionnée dans ce dépôt public (sa licence l'interdit). Le build la télécharge donc depuis la source officielle, la vérifie, puis la sert depuis le site.

## Context

La direction « La DA de Slush » est validée (`DESIGN.md`, écrans approuvés dans `docs/design/directions/e-da-slush/`). Le code de `web/` porte encore l'ancien système :

- des variables CSS dans `web/app/globals.css` (`--bg #f7f5f0`, `--ink`, `--accent #ff5a1f`…), avec un bloc `html[data-theme="dark"]` ;
- les couleurs hsl de shadcn et `--radius` dans `web/tailwind.config.ts`, qu'aucun composant n'emploie ;
- les polices Geist et Plus Jakarta (`next/font/google`) et Labil Grotesk (`@font-face` local) ;
- 48 classes `.pf-*` en CSS pur, une dizaine de composants en classes Tailwind ;
- un gabarit de courriel (`web/emails/ContactEmail.tsx`, React Email) aux couleurs en dur.

Le contrôle `node .github/scripts/design.mjs`, lancé par la CI, relève environ 89 couleurs hors palette dans `web/`. La version du projet lit encore `docs/design/`, que le kit ignore désormais.

Ces forces ont pesé sur la décision :

- **Une seule PR.** Elle porte la direction et toute la migration vers `develop`, et elle ne s'ouvre qu'une fois le contrôle vert. Entre deux jalons, le site doit rester lisible : chaque page se migre dans sa propre feature (4 à 11).
- **La licence de General Sans.** C'est l'ITF Free Font License 2.0 (17/08/2026), lue dans `License/FFL.txt` de l'archive officielle. Elle autorise l'auto-hébergement « for use on your own websites », y compris pour un usage commercial, sans mention obligatoire. Elle interdit de mettre les fichiers à disposition « through … repository … publicly accessible servers », et toute modification : « subsetting, format conversion ». Le dépôt `jm-portfolio` est public.
- **Archivo** est sous licence OFL et se charge par `next/font/google`, avec l'axe de largeur `wdth` (62 à 125) : la direction utilise la largeur 62 %.
- **Le format `DESIGN.md` 0.5.0** refuse `linear()` dans `timingFunction`. Le ressort exact n'existe donc que dans la prose (« Motion ») ; l'en-tête n'en donne qu'une approximation en `cubic-bezier`.
- **Le courriel** : React Email écrit les styles en ligne et ne lit pas de variables CSS.

## Requirements

**User stories**:

- En tant que Jean-Marc, je veux que chaque valeur de `DESIGN.md` ait un seul nom dans le code, pour que les pages migrées n'inventent rien et que le contrôle des couleurs devienne un vrai garde-fou.
- En tant que visiteur, je veux que les titres et le texte s'affichent dans leurs polices dès le premier rendu, sans saut.

**Acceptance criteria**:

- **AC-1**: Chaque couleur, espacement, rayon et mouvement de l'en-tête de `DESIGN.md` existe une fois dans `web/app/styles/tokens.css`, sous une variable nommée `--<famille>-<nom du token>` (`--color-accent-blue`, `--space-page-margin`, `--radius-card`, `--motion-flip-duration`…). Les couleurs, espacements et rayons existent aussi dans le thème Tailwind, sous le même nom (`bg-accent-blue`, `p-page-margin`, `rounded-card`).
- **AC-2**: Les neuf styles de texte de `DESIGN.md` existent chacun en une classe `type-<nom>` (`type-display`… `type-label`). Chaque classe porte la police, la taille (fluide pour les titres et `lede`, entre le minimum et le maximum de la prose « Typography »), la graisse, l'interlignage, l'espacement des lettres et la casse. Les styles Archivo y ajoutent la largeur 62 %. Les variantes de Tailwind s'y appliquent (`md:type-title`).
- **AC-3**: Archivo (romain et italique) et General Sans se chargent depuis le site lui-même, préchargées. Le navigateur du visiteur n'envoie aucune requête à Google ni à Fontshare. Sur la page de test des classes `type-*` (aucune page n'emploie encore les polices), mesuré dans le panneau Performance de Chrome : aucun saut quand les polices sont en cache, et un décalage de mise en page dû aux polices d'au plus 0,05 au premier chargement, grâce au repli condensé d'Archivo.
- **AC-4**: Aucun fichier de General Sans n'est versionné. Les commandes `dev` et `build` de `web/` (donc aussi celles de la racine, de la CI et de Vercel) le téléchargent depuis l'archive officielle de Fontshare et extraient `GeneralSans-Variable.woff2` sans le modifier. Le script vérifie l'empreinte SHA-256 du fichier extrait, puis l'écrit dans un dossier ignoré par git. Si le téléchargement échoue après trois tentatives, ou si l'empreinte diffère, le build s'arrête sur un message qui dit quoi faire. Il ne se replie jamais en silence sur une autre police.
- **AC-5**: Le gabarit du courriel ne prend ses couleurs que dans `web/lib/design/palette.ts`, où elles sont nommées comme dans `DESIGN.md`. Il ne charge plus aucune police web. `design.mjs` ne relève plus rien dans `web/emails/`, et l'aperçu `npm run email` s'affiche.
- **AC-6**: `.github/scripts/design.mjs` est celui du kit, qui ignore `docs/design/`. Il ne relève plus rien dans les fichiers de cette feature (`tokens.css`, `tailwind.config.ts`, `palette.ts`, `layout.tsx`, `emails/`). Les écarts qui restent sont tous dans les fichiers des pages et du cadre à migrer (features 4 à 11).
- **AC-7**: Les pages actuelles s'affichent comme avant cette feature, en clair (FR et EN). Les anciennes variables, Geist, Plus Jakarta et Labil Grotesk restent chargées jusqu'à la feature 12, et aucune page n'emploie encore les nouveaux tokens. `npm run verify` à la racine (build du site et du Studio) passe. L'étape « Design » de la CI (`design.mjs`) reste rouge, ce qui bloque la fusion jusqu'à la dernière page migrée : c'est voulu.

## Options considered

### Option 1 : variables CSS lues par Tailwind, polices par next/font, General Sans téléchargée au build

Les tokens deviennent des variables CSS, que le thème Tailwind référence. Les styles de texte sont des classes déclarées par un plugin Tailwind. Archivo passe par `next/font/google` ; General Sans par `next/font/local`, à partir d'un fichier téléchargé avant chaque build.

**Pros**:

- Une seule source pour les classes Tailwind et pour le CSS pur des `.pf-*` qui restent à migrer.
- Les polices sont préchargées et servies par le site, avec des polices de repli aux métriques ajustées.
- La licence de General Sans est respectée sans rendre le dépôt privé.

**Cons**:

- Le build dépend de Fontshare et d'une adresse de téléchargement qu'il ne documente pas.
- Les valeurs sont écrites deux fois (`tokens.css` et `palette.ts`), et rien ne contrôle que leurs noms concordent.

### Option 2 : thème Tailwind généré par `design.md export json-tailwind`

L'outil du format produit le `theme.extend` à partir de `DESIGN.md`.

**Pros**:

- Rien n'est recopié à la main.

**Cons**:

- Le CSS pur ne peut pas lire le thème, alors que 48 classes `.pf-*` en dépendent pendant la migration.
- L'outil est en version alpha, et il ne connaît pas le ressort exact, qui n'est écrit que dans la prose.

### Option 3 : General Sans par le CDN Fontshare

Une balise `<link>` vers l'API Fontshare, que la licence prévoit.

**Pros**:

- Rien à télécharger ni à maintenir.

**Cons**:

- Chaque visite contacte Fontshare, le texte peut sauter au chargement (AC-3 non tenu), et l'API peut être coupée sans préavis.

## Decision

**Chosen option**: Option 1 : variables CSS lues par Tailwind, polices par next/font, General Sans téléchargée au build.

Les tokens de `DESIGN.md` entrent dans le code sous leurs propres noms, dans `tokens.css`, le thème Tailwind et `palette.ts`. Les deux polices sont servies par le site. L'ancien système cohabite avec le nouveau jusqu'à la recette.

**Implementation skills**: aucun skill de communauté installé dans le projet ne touche à cette décision.

## Rationale

La migration se fait page par page, sur plusieurs jalons. Pendant ce temps, du CSS pur (`.pf-*`) et des classes Tailwind cohabitent : seules des variables CSS servent les deux. Prendre les noms de `DESIGN.md` évite une table de correspondance, et c'est ce que demande la feature (« un nom unique »).

Pour General Sans, la licence ferme le dépôt public mais ouvre l'auto-hébergement. Le téléchargement au build est la seule voie qui garde à la fois le dépôt public, des polices sans saut, et aucun tiers côté visiteur. L'empreinte SHA-256 transforme la dépendance à une adresse non documentée en échec visible plutôt qu'en police changée en silence.

La cohabitation suit le schéma de l'étrangleur (le nouveau pousse à côté de l'ancien, puis l'ancien est retiré). Les couleurs shadcn, qu'aucun composant n'emploie, sont remplacées tout de suite, sans risque.

## Feature design

**Data model sketch**: aucun. Pas de schéma Sanity touché, pas de donnée persistée.

**Fichiers et surfaces** :

| Fichier | Rôle | Nouveau ou modifié |
|---|---|---|
| `web/app/styles/tokens.css` | un `:root` en CSS simple, hors de toute couche Tailwind, avec toutes les variables des tokens (AC-1) | nouveau |
| `web/tailwind.config.ts` | `theme.extend` : `colors`, `spacing`, `borderRadius` depuis les variables, `fontFamily.display` et `fontFamily.body` avec leurs replis ; plugin `type-*` ; couleurs shadcn et `--radius` retirés (aucun usage trouvé) ; `sans`, `labil`, `labilBold` gardés | modifié |
| `web/app/layout.tsx` | charge Archivo et General Sans, pose leurs variables sur `<html>` ; `import "./styles/tokens.css"` avant `import "./globals.css"` ; `viewport.themeColor` réduit à une seule valeur, `#000000` (token `background`) ; garde Geist et Plus Jakarta | modifié |
| `web/scripts/polices.mjs` | télécharge, extrait et vérifie General Sans (AC-4), Node pur, sans dépendance | nouveau |
| `web/package.json` | `"dev": "node scripts/polices.mjs && next dev"` et `"build": "node scripts/polices.mjs && next build"` : l'appel est dans la commande, pas dans un `prebuild`, pour passer même si Vercel lance `next build` lui-même | modifié |
| `web/.gitignore` | ignore `app/fonts/fontshare/` | modifié |
| `web/lib/design/palette.ts` | couleurs de `DESIGN.md` en objet `as const`, mêmes noms | nouveau |
| `web/emails/ContactEmail.tsx` | couleurs depuis `palette.ts` (import relatif `../lib/design/palette`, que l'aperçu React Email résout) ; config Tailwind interne tirée de `palette` ; `@import` de Geist supprimé ; pile de polices `Arial, sans-serif` | modifié |
| `.github/scripts/design.mjs` | recopié du kit (dépôt `workflow`, `templates/.github/scripts/design.mjs`) | remplacé |

**Nommage des variables** (AC-1). La règle : `--<famille>-<chemin du token>`, les niveaux imbriqués joints par un trait d'union.

- Couleurs (18) : `--color-primary`, `--color-on-primary`, `--color-background`, `--color-on-background`, `--color-on-background-muted`, `--color-surface`, `--color-surface-tint`, `--color-text`, `--color-text-muted`, `--color-border`, `--color-accent-blue`, `--color-accent-yellow`, `--color-accent-lavender`, `--color-accent-green`, `--color-accent-orange`, `--color-accent-violet`, `--color-on-accent`, `--color-on-violet`.
- Espacements : `--space-<token>` (`--space-page-margin`, `--space-xs` … `--space-section`). Dans `theme.extend.spacing`, les clés `xs` à `xl` alimentent aussi `w-*`, `h-*` et `gap-*` (`w-lg` existe) ; `max-w-sm` et `max-w-xl` gardent leurs valeurs Tailwind, qui priment.
- Rayons : `--radius-<token>` (`--radius-media`, `--radius-tile`, `--radius-card`, `--radius-full`).
- Mouvement : `--motion-<token>-duration` et `--motion-<token>-easing` pour `default`, `flip`, `fill`, `enter`, `page-transition` ; `delay` (toujours 0) n'est pas exporté. Pour `flip` et `enter`, `tokens.css` pose d'abord le `cubic-bezier` de l'en-tête, puis un bloc `@supports (transition-timing-function: linear(0, 1))` le remplace par le ressort exact de la prose (`linear(0, 0.5737 7.6%, …, 1)`). Safari avant 17.2 garde ainsi l'approximation. GSAP s'en servira à la feature 3.
- Polices : `--font-archivo` et `--font-general-sans`, posées par next/font.
- Transparence : Tailwind 3 ne génère pas `bg-accent-blue/50` sur une variable hexadécimale. Une page qui a besoin d'une couleur transparente écrit `color-mix(in srgb, var(--color-accent-blue) 50%, transparent)`.

**Les styles de texte** (AC-2), taille fluide `clamp(min, vw, max)` ; les vw viennent des écrans approuvés :

| Classe | Police | Taille | Graisse | Interlignage | Autres |
|---|---|---|---|---|---|
| `type-display` | Archivo | `clamp(64px, 17vw, 290px)` | 900 | 0.8 | capitales, largeur 62 %, lettres -0.005em |
| `type-title-xl` | Archivo | `clamp(54px, 9vw, 150px)` | 900 | 0.86 | idem |
| `type-project-name` | Archivo | `clamp(44px, 7.5vw, 124px)` | 900 | 0.86 | idem |
| `type-title` | Archivo | `clamp(48px, 7vw, 104px)` | 900 | 0.86 | idem |
| `type-stat` | Archivo | `clamp(38px, 4.4vw, 72px)` | 900 | 0.86 | idem |
| `type-lede` | General Sans | `clamp(22px, 2.4vw, 34px)` | 500 | 1.15 | |
| `type-body` | General Sans | 18px | 400 | 1.5 | |
| `type-action` | General Sans | 14px | 600 | 1 | capitales, lettres 0.02em |
| `type-label` | General Sans | 11px | 700 | 1 | capitales, lettres 0.04em |

Une page qui doit dépasser le maximum (le titre d'une page projet, jusqu'à 330 px selon la prose) surcharge la taille localement ; la classe reste la base. L'italique (titres « en mouvement » de la prose) s'ajoute avec la classe `italic` de Tailwind.

Mécanique : un plugin `plugin(({ addUtilities }) => …)` de `tailwindcss/plugin` déclare les neuf classes, pour que les variantes (`md:`, `hover:`) s'y appliquent. Chaque classe Archivo écrit `font-stretch: 62%` (Tailwind 3 n'a pas d'utilitaire pour la largeur).

**Chargement des polices** (AC-3) :

- Archivo : `Archivo({ subsets: ["latin"], style: ["normal", "italic"], axes: ["wdth"], variable: "--font-archivo", display: "swap", adjustFontFallback: false })`, graisse variable par défaut. Les métriques d'Arial ne peuvent pas imiter une largeur de 62 % : le repli est une pile condensée.
- General Sans : `localFont({ src: "./fonts/fontshare/GeneralSans-Variable.woff2", weight: "200 700", variable: "--font-general-sans", display: "swap", adjustFontFallback: "Arial" })`.
- `fontFamily.display` : `["var(--font-archivo)", "Arial Narrow", "Impact", "sans-serif"]` ; `fontFamily.body` : `["var(--font-general-sans)", "Arial", "sans-serif"]` (les replis des écrans approuvés).
- Les deux variables vont sur `<html>`, à côté de celles de Geist et de Plus Jakarta.

**Le script `polices.mjs`** (AC-4) :

1. Si `app/fonts/fontshare/GeneralSans-Variable.woff2` existe et que son SHA-256 vaut l'empreinte attendue, il s'arrête : rien à faire.
2. Sinon, il télécharge `https://api.fontshare.com/v2/fonts/download/general-sans` avec `fetch` (redirections suivies, `AbortSignal.timeout(20000)`). Il exige `res.ok` et un type de contenu qui n'est pas `text/html`, pour ne jamais lire une page d'erreur comme une archive. Il fait trois tentatives, espacées de 1 s puis 3 s.
3. Il lit l'archive sans dépendance : il trouve l'entrée `GeneralSans_Complete/Fonts/WEB/fonts/GeneralSans-Variable.woff2` dans le répertoire central, prend ses tailles là (pas dans l'en-tête local), décompresse avec `node:zlib` (`inflateRawSync`) pour la méthode 8, copie telle quelle pour la méthode 0, et refuse toute autre méthode ainsi que le ZIP64.
4. Il vérifie le SHA-256 du fichier extrait (pas de l'archive, qui change à chaque téléchargement) contre la constante `49d3fbd2f1bcc9850d8d939cabf107d6ade508ce08419fca466b06879e4a0a8e`, relevée le 17/12/2026, puis écrit le fichier.
5. En cas d'échec (réseau, entrée absente, format refusé, empreinte différente), il quitte avec le code 1 et un message en français. Ce message dit ce qui a échoué et, pour une empreinte différente, qu'il faut relire la licence et la police mises à jour avant de changer la constante.

**Value sourcing**:

| Action | Valeur produite | Source |
|---|---|---|
| `tokens.css` | chaque valeur de couleur, d'espacement, de rayon, de durée | l'en-tête YAML de `DESIGN.md` |
| `tokens.css` | courbe de `flip` et `enter` | le ressort exact de la section « Motion » de `DESIGN.md` |
| classes `type-*` | familles, graisses, interlignages, espacements | l'en-tête YAML de `DESIGN.md` |
| classes `type-*` | minimum et maximum des tailles fluides | la prose « Typography » de `DESIGN.md` |
| classes `type-*` | valeur en vw des tailles fluides | `docs/design/directions/e-da-slush/style.css` (écrans approuvés) |
| classes `type-*` | lettres -0.005em des titres | `style.css` des écrans approuvés (`.t`) |
| `polices.mjs` | adresse de l'archive, chemin de l'entrée, empreinte | relevés le 17/12/2026 sur Fontshare (cette spec) |
| `palette.ts` | couleurs du courriel | l'en-tête YAML de `DESIGN.md` |
| `ContactEmail.tsx` | quelle couleur va où | voir *Key invariants* |

**Key invariants**:

- Un token de `DESIGN.md` a un seul nom, le même partout : variable CSS, clé Tailwind, clé de `palette.ts`.
- `tokens.css` et `palette.ts` n'écrivent que des valeurs de l'en-tête de `DESIGN.md`. Changer une valeur commence par `DESIGN.md`.
- Le fichier de General Sans n'est jamais modifié, sous-ensemblé ni converti (licence, section 02), et jamais versionné.
- Correspondances du courriel, chaque usage actuel :

  | Usage | Aujourd'hui | Token |
  |---|---|---|
  | Fond de la page (`Body`) | `#f7f5f0` | `background` |
  | Carte du message | `#ffffff` | `surface` |
  | Bandeau d'en-tête | `ink` `#1a1a18` | `background` |
  | Petit texte du bandeau | `#9c988c` | `on-background-muted` |
  | Titre du bandeau | `#f4f1ea` | `on-background` |
  | Texte courant | `ink` | `text` |
  | Texte secondaire | `muted` `#6b6961` | `text-muted` |
  | Encadré des champs | fond `#f7f5f0`, filet 1px `#ddd8cc` | fond `surface-tint`, filet 2px `border` |
  | Bouton | `ink` | `primary`, texte `on-primary`, rayon `9999px` écrit dans le gabarit (ce n'est pas une couleur) |
  | Accent orange | `accent` `#ff5a1f` | retiré, sans remplacement |

- Police du courriel : la pile `Arial, sans-serif`. Les clients de messagerie ne chargent pas les polices web de façon fiable, d'où le retrait de l'`@import` de Geist.

**Security model**: aucune donnée ni droit d'accès touchés. Le script télécharge un fichier de police, ne l'exécute pas, et vérifie son empreinte avant de l'écrire.

**Configuration required**: aucune variable d'environnement. Le build a besoin d'un accès sortant à `api.fontshare.com` (le cas sur Vercel et dans la CI GitHub).

**Critical test scenarios**:

- Build propre : supprimer `app/fonts/fontshare/`, lancer `npm run build`. La police est téléchargée, vérifiée, et le build passe. Vérifie **AC-4**.
- Empreinte fausse : changer un caractère de la constante, lancer `node scripts/polices.mjs`. Il quitte en code 1 avec le message, sans écrire de fichier. Vérifie **AC-4**.
- Rendu : sur une page de test locale (non versionnée) qui applique les neuf classes `type-*`, comparer avec les écrans approuvés à 1440 et à 390 px de large. Vérifie **AC-2**.
- Polices : sur la page de test, en production locale (`npm run build` puis `npm start`), le panneau Réseau ne montre aucune requête vers Google ni Fontshare. Le panneau Performance montre un décalage lié aux polices d'au plus 0,05 cache vide, et aucun saut cache plein. Vérifie **AC-3**.
- Contrôle : `node .github/scripts/design.mjs` ne liste plus que des fichiers de pages et du cadre. Vérifie **AC-5**, **AC-6**.
- Non-régression : les six pages, en FR et en EN, comparées avant et après, sans différence visible. Vérifie **AC-7**.

## Build plan

Approche Tracer Bullet, ramenée à cette feature : le premier jalon fait passer un token (une couleur) et une police de bout en bout, du `DESIGN.md` jusqu'à une classe utilisable. Les suivants élargissent.

1. Recopier `design.mjs` du kit et relever la liste des écarts de départ, satisfies **AC-6**.
2. Écrire `scripts/polices.mjs`, l'appeler dans les commandes `dev` et `build` de `web/`, ignorer `app/fonts/fontshare/` ; essayer le cas propre et l'empreinte fausse, satisfies **AC-4**.
3. Charger Archivo (romain et italique) et General Sans dans `layout.tsx` (Geist et Plus Jakarta restent), réduire `themeColor` à `#000000` ; vérifier le réseau, satisfies **AC-3**, **AC-6**, **AC-7**.
4. Écrire `tokens.css` (couleurs, espacements, rayons, mouvement), l'importer avant `globals.css`, et brancher `colors`, `spacing`, `borderRadius` et `fontFamily` dans le thème Tailwind en retirant les couleurs shadcn et `--radius`, satisfies **AC-1**, **AC-7**.
5. Ajouter le plugin des classes `type-*`, les comparer aux écrans approuvés sur la page de test, et y mesurer le décalage dû aux polices, satisfies **AC-2**, **AC-3**.
6. Écrire `palette.ts` et y brancher `ContactEmail.tsx` selon la table des correspondances ; vérifier l'aperçu (`npm run email`), satisfies **AC-5**.
7. Relancer `design.mjs` et `npm run verify`, puis comparer les six pages en FR et en EN avant et après, satisfies **AC-6**, **AC-7**.

## Consequences

**Positive**:

- Les features 4 à 11 migrent chaque page sur des noms déjà en place, et le contrôle des couleurs mesure leur avancement.
- Les polices arrivent sans saut ni tiers, et le dépôt reste public dans le respect de la licence.

**Negative / tradeoffs**:

- Le build, en local comme sur Vercel, échoue si Fontshare ne répond pas ou change son archive. Le correctif est alors manuel : relire la licence, vérifier la nouvelle police, mettre à jour l'empreinte.
- Jusqu'à la feature 12, le site charge cinq familles de polices (Geist, Plus Jakarta, Labil, Archivo, General Sans) : le premier chargement est plus lourd pendant la migration. Comme la PR unique ne part qu'à la fin, aucun visiteur ne le voit.
- La CI reste rouge sur `design.mjs` jusqu'à la dernière page migrée. C'est voulu, mais le statut rouge ne distingue plus un nouvel écart d'un écart prévu : il faut lire la liste.
- Les valeurs sont écrites deux fois (`tokens.css`, `palette.ts`), et la concordance des noms ne repose que sur la relecture.

**Neutral**:

- `docs/design/` (aperçus et planche) garde ses polices par CDN : ce sont des aperçus, hors du build.
- Le mode sombre (`darkMode`, `html[data-theme="dark"]`) n'est pas touché ici : c'est la feature 2.

## Migration plan

**Strategy**: strangler (étrangleur).
**Phases**:

1. Cette feature : les nouveaux tokens et polices existent à côté de l'ancien système, et aucune page ne les emploie encore.
2. Features 4 à 11 : chaque page et le cadre passent aux nouveaux noms ; les écarts de `design.mjs` baissent page après page.
3. Feature 12 (recette) : retrait des anciennes variables de `globals.css`, de Geist, de Plus Jakarta, de Labil Grotesk (`@font-face` et fichiers de `public/fonts/`) et des clés `sans`, `labil`, `labilBold` ; `design.mjs` vert.

**Rollback**: chaque phase tient en commits sur `feat/refonte-slush` ; revenir en arrière, c'est annuler le commit du jalon. Rien n'atteint `develop` avant la PR unique.
**Risks**: une classe Tailwind de l'ancien thème employée sans que la recherche l'ait vue (seuls des `bg-card` de variables CSS ont été trouvés) ; à surveiller dans la comparaison avant et après de l'étape 7.

## Follow-up

- [ ] Feature 3 (mouvement de base) : enregistrer les courbes dans GSAP (`CustomEase`) à partir des variables `--motion-*`, pour que CSS et GSAP partagent les mêmes valeurs.
- [ ] Feature 12 : vérifier qu'aucune requête vers les anciennes polices ne subsiste et que `public/fonts/LabilGrotesk-*` a disparu.
