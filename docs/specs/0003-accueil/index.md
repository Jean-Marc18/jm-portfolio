# 0003. L'accueil de la refonte, repris de la maquette validée

**Date**: 2026-12-17
**Status**: In Progress

## Summary

L'accueil devient celui de la maquette validée (`docs/design/directions/e-da-slush/accueil.html`) : le nom en capitales condensées dont les lettres roulent, l'accroche et deux boutons, les projets en lignes qui se remplissent de leur couleur au survol avec la capture qui suit le curseur, la méthode en open source et quatre cartes de faits. Le mouvement, les mesures et les textes viennent de la maquette ; les cartes, la navigation, le pied, les jetons et le contenu viennent du site. Les textes de contenu passent dans Sanity, chaque projet y reçoit sa couleur, et les briques de mouvement construites ici servent ensuite aux autres pages.

## Requirements

**User stories**:
- En tant que client ou recruteur, je veux comprendre en un écran qui est Jean-Marc et ce qu'il fait, puis voir ce qu'il a construit, pour décider de le contacter.
- En tant que Jean-Marc, je veux changer l'accroche, la méthode, l'ordre et la couleur des projets dans le Studio, sans toucher au code.
- En tant que visiteur au clavier, sur téléphone ou avec moins d'animation, je veux le même contenu, lisible et utilisable.

**Acceptance criteria**:
- **AC-1**: L'accueil montre, dans cet ordre et dans des cartes du cadre : le héros (fond `surface-tint`), les projets (fond blanc), la méthode (fond `surface-tint`), les faits (fond blanc). Les anciennes sections de l'accueil (bande de stack, services, à propos, contact) n'y sont plus. Côte à côte avec la maquette à 1440 et 390 px, les deux se correspondent (composition, tailles, espacements, couleurs).
- **AC-2**: Le héros occupe la hauteur de l'écran sous la bande. Le nom, une ligne par mot, en capitales condensées ultra grasses ; l'accroche en dessous ; deux boutons à deux faces : « Voir les projets » (descend à la liste) et « Me contacter » (ouvre Contact avec le carrousel).
- **AC-3**: Au chargement (après le préchargeur s'il joue), chaque lettre du nom roule depuis le bas comme une machine à sous, puis l'accroche et les boutons montent. Le nom reste lu entier par un lecteur d'écran.
- **AC-4**: La liste montre tous les projets, dans l'ordre du Studio. Chaque ligne : le nom en capitales condensées, le sous-titre, l'année, séparés par des filets noirs de 2 px. Une ligne mène à l'étude de cas (`/projets/<slug>`, avec le carrousel) quand le projet en a une, sinon au site du projet dans un nouvel onglet, annoncé comme tel.
- **AC-5**: Au survol ou au focus d'une ligne, elle se remplit de la couleur du projet depuis le bas en 0,25 s, filets compris ; le texte passe à la couleur lisible sur cette couleur (blanc sur violet).
- **AC-6**: Sur un écran à pointeur fin qui survole, la capture du projet sort au-dessus de la ligne avec le ressort, inclinée, puis suit le curseur à l'horizontale. Pas de capture sur un écran tactile, sous 760 px, ni avec moins d'animation.
- **AC-7**: La couleur d'un projet se choisit dans le Studio parmi les six couleurs de la palette ; un projet sans couleur en reçoit une, dans l'ordre de la palette selon sa place.
- **AC-8**: La méthode : un titre incliné avec un mot dans une pastille violette (« Ma méthode, en » + « open source »), un texte, et deux boutons vers les sites de Maedow Flow et Maedow Arch, ouverts dans un nouvel onglet.
- **AC-9**: Quatre cartes de faits en couleur (orange, jaune, bleu, violet en texte blanc) : les années d'expérience, le dernier poste et ses années, les langues, la ville. Quatre colonnes, deux sous 960 px, une sous 520 px.
- **AC-10**: Au défilement, une fois chacun : le titre de la méthode entre lettre à lettre, les lignes de projets montent l'une après l'autre, les cartes de faits arrivent en 3D. Ce qui est déjà à l'écran à l'arrivée par le carrousel ne rejoue rien.
- **AC-11**: Avec `prefers-reduced-motion: reduce`, tout est visible d'emblée : ni lettres qui roulent, ni montée, ni apparition, ni capture ; le remplissage des lignes reste instantané.
- **AC-12**: Tout texte existe en français et en anglais. Les textes de contenu (accroche, intro des projets, méthode, couleurs, projets, faits) viennent de Sanity ; quand Sanity ne répond pas, l'accueil s'affiche en entier avec les textes de la maquette.
- **AC-13**: Au clavier : le focus visible suit l'ordre de lecture, une ligne de projet au focus se remplit comme au survol, et le titre `h1` est le nom.
- **AC-14**: Aucune couleur hors de `DESIGN.md` dans les fichiers de l'accueil ; Lighthouse sur l'accueil reste à 95 ou plus en accessibilité.

## Decision

**Chosen option**: Option 1: reprendre la maquette dans les composants du site, contenu dans Sanity.

L'accueil est reconstruit en composants React qui reproduisent la maquette (mesures, textes, mouvement), branchés sur les jetons, les pastilles, le cadre et le contenu Sanity du site ; les briques de mouvement vivent dans `web/lib/animations/` pour les pages suivantes.

**Implementation skills**: `gsap-react`, `gsap-scrolltrigger`, `gsap-plugins` (plugins GSAP officiels) · `sanity-best-practices` (`sanity-io/agent-toolkit`, `.agents/skills/sanity-best-practices/`)

## Rationale

Le raisonnement et les options écartées : voir [rationale.md](rationale.md).

## Feature design

**Ce qui vient de la maquette, ce qui vient du site.**

| Pris à la maquette (`accueil.html`, `style.css`, `mouvement.js`) | Pris au site |
|---|---|
| L'ordre des sections et leur fond ; les mesures (`clamp` des titres, marges intérieures `.dedans`, grille des lignes `1fr / 30ch / 4ch`, cartes de faits `3 / 4`, rayon 28 px) | La carte de page, la bande, la navigation et le pied (feature 4) : l'accueil n'en recrée aucun |
| Les textes, comme valeurs de repli | Les couleurs : jetons `--color-*` de `tokens.css`, jamais les hex de la maquette |
| Le mouvement : lettres qui roulent (1,1 s, 0,05 s d'écart), montée (3em, 1 s, 0,1 s d'écart, à 0,6 s), apparitions (`top 85%`, une fois), capture (`quickTo` 0,6 s `power3`) | Les durées et courbes : jetons `--motion-*` en CSS ; en GSAP, « net » et « ressort » déclarés avec `CustomEase` (les points exacts du ressort donnés par `DESIGN.md`) |
| Les boutons à deux faces et leurs couleurs | `FlipPill` (feature 4) et `PageLink` (spec 0002) |
| Les captures dans une carte noire de 3 px, ombre 8 px, rayon 16 px, inclinée de −4° | `next/image` et l'image de couverture du projet dans Sanity |
| Les points de rupture 960, 760 et 520 px | Le rayon de carte mobile (`--radius-card-mobile`) et la nav mobile du cadre |

**Data model sketch** (Sanity, champs ajoutés ; rien n'est retiré) :
- `project.color` : `string`, optionnel, liste fermée `blue | yellow | lavender | green | orange | violet` (les noms de `Face` dans `FlipPill`), en liste de boutons radio dans le groupe « Visuel ».
- `siteSettings`, nouveau groupe « Accueil » :
  - `heroName` : `string`, requis (« Jean-Marc Koffi » ; un mot par ligne à l'écran) ;
  - `heroTagline` : `internationalizedArrayString`, requis ;
  - `projectsIntro` : `internationalizedArrayString` (« Ce que j'ai construit. ») ;
  - `methodTitle` : `internationalizedArrayString` (« Ma méthode, en ») ;
  - `methodHighlight` : `internationalizedArrayString` (« open source », dans la pastille) ;
  - `methodText` : `internationalizedArrayText` ;
  - `methodLinks` : tableau de deux objets au plus, `{ label: internationalizedArrayString, url: url (https) }`.
- Les types générés (`sanity typegen`) et les types du site (`CmsProject`, `ProjectItem`, contenu du site) gagnent ces champs. `defaults.ts` porte les textes de la maquette en FR et en EN, champ par champ.

**API surface** : aucune route. Lectures GROQ existantes (`getProjects`, `getSiteContent`) étendues aux nouveaux champs ; `project` et `siteSettings` sont déjà dans `CONTENT_TYPES` de la revalidation.

**Composants** (`web/components/layout/accueil/`) :
| Composant | Rôle |
|---|---|
| `HerosAccueil` | nom (lettres qui roulent), accroche et boutons qui montent |
| `ListeProjets` + `LigneProjet` | la liste, le remplissage, le lien, la capture qui suit le curseur |
| `MethodeAccueil` | titre incliné avec la pastille, texte, deux boutons |
| `FaitsAccueil` | les quatre cartes |
| `app/styles/accueil.css` | les mesures de la maquette, en jetons |

**Briques de mouvement** (`web/lib/animations/`, réutilisables, aucune n'a de texte ni de sélecteur propre à l'accueil) :
| Brique | Ce qu'elle fait | Valeurs |
|---|---|---|
| `useLettresQuiRoulent(ref)` | découpe chaque ligne en lettres empilées, pose `aria-label` sur le titre et `aria-hidden` sur les lignes, les fait rouler | `yPercent` 0 → −50, 1,1 s, 0,05 s d'écart, ressort |
| `useMontee(ref)` | fait monter `[data-monte]` | `y` 3em → 0, opacité, 1 s, 0,1 s d'écart, départ 0,6 s après les lettres (0,4 s sans lettres) |
| `useApparitions(ref)` | `[data-incline]` lettre à lettre depuis la fin (`x` −0,25em, 0,65 s, 0,015 s) ; `[data-lignes]` enfants (`y` 1,5em, 0,85 s, 0,08 s) ; `[data-cartes]` en 3D (perspective 1200, `x` 5em, `z` 20em, `rotateY` −30°, échelle 0,75, 0,85 s, 0,2 s en tout) ; ressort, `top 85%`, une fois | |
| `useCapture(ref)` | la capture d'une ligne suit le curseur | `x` borné à la ligne, décalé de 28 px, `quickTo` 0,6 s `power3` |
- Toutes attendent `getCoverRemainingDelay()` (préchargeur) et se posent dans leur état final quand `prefersReducedMotion()` ou `introSautee()` (arrivée par le carrousel). `useApparitions` saute aussi ce qui est déjà dans l'écran à l'arrivée par le carrousel.
- `lib/gsap.ts` enregistre `CustomEase` et crée « net » et « ressort ».

**Value sourcing** :
| Ce qui s'affiche | Valeur | Source |
|---|---|---|
| Nom | lignes du `h1` | `siteSettings.heroName`, coupé aux espaces ; repli `defaults.ts` |
| Accroche | texte | `siteSettings.heroTagline` (langue courante) ; repli |
| Boutons du héros | libellés, cibles | `dictionaries.ts` (interface) ; cibles `#travaux` et `/contact` |
| Intro des projets | texte | `siteSettings.projectsIntro` ; repli |
| Ligne de projet | nom, sous-titre, année | `project.name`, `project.sub`, `project.year` |
| Ligne de projet | couleur | `project.color` ; sinon la palette dans l'ordre (`blue, yellow, lavender, green, orange, violet`) à l'index de la ligne |
| Ligne de projet | couleur du texte au survol | noir, blanc sur violet (`--color-on-violet`) |
| Ligne de projet | lien | `caseStudyHref` sinon `project.url` (nouvel onglet) |
| Capture | image, texte alternatif | `project.cover` ; pas de capture si absente |
| Ordre des projets | ordre | `orderRank` du Studio (lecture actuelle) |
| Méthode | titre, pastille, texte, liens | `siteSettings.methodTitle`, `methodHighlight`, `methodText`, `methodLinks` ; repli |
| Fait 1 | « 2+ ans » | `siteSettings.yearsOfExperience` + unité de `dictionaries.ts` ; légende de `dictionaries.ts` |
| Fait 2 | entreprise, années | la plus récente des `experience` (`company`, `startYear`, `endYear` ou « aujourd'hui ») |
| Fait 3 | « FR · EN », « Français, English » | les langues du site (configuration i18n), en codes ; légende `siteSettings.languages` |
| Fait 4 | « Abidjan », « Côte d'Ivoire » | `siteSettings.location`, coupé à la première virgule (ville en grand, reste en légende) |
| Couleurs des faits, des boutons | faces | fixes, reprises de la maquette (orange, jaune, bleu, violet ; boutons jaune et vert, méthode bleu et jaune) |
| Durées, courbes | | jetons `--motion-*` et `CustomEase` « net », « ressort » |

**Key invariants** :
- L'accueil ne contient aucun texte de contenu en dur : uniquement Sanity, avec `defaults.ts` en repli.
- Aucune couleur écrite hors des jetons (`npm run design`).
- Aucune animation ne cache un contenu si le JavaScript échoue : l'état caché n'est posé que par le script, juste avant de l'animer.
- Les briques de mouvement ne connaissent pas l'accueil.

**Security model** : contenu public, lu sans jeton ; les liens externes ont `rel="noopener noreferrer"`.

**Discoverability** : le titre et la description de l'accueil restent ceux de `siteSettings.seoTitle` et `seoDescription` (déjà en place) ; un seul `h1`, le nom.

**Critical test scenarios** :
- Côte à côte avec la maquette à 1440 et 390 px, après le chargement et au survol d'une ligne. Vérifie **AC-1**, **AC-2**, **AC-5**, **AC-6**, **AC-9**.
- Chargement : les lettres roulent, l'accroche et les boutons montent ; lecteur d'écran : le `h1` se lit « Jean-Marc Koffi ». Vérifie **AC-3**, **AC-13**.
- Studio : changer la couleur et l'ordre d'un projet, l'accroche ; l'accueil suit après revalidation. Couper Sanity : l'accueil reste entier. Vérifie **AC-4**, **AC-7**, **AC-12**.
- Moins d'animation, puis arrivée par le carrousel depuis Services. Vérifie **AC-10**, **AC-11**.
- `npm run design` et Lighthouse. Vérifie **AC-14**.

## Build plan

Tracer Bullet : un fil complet (Sanity → page → écran) d'abord, puis l'accueil s'épaissit section par section, chacune finie avant la suivante.

1. Le fil : champs Sanity (`project.color`, groupe « Accueil »), `typegen`, types du site, GROQ, `defaults.ts` en FR et EN ; l'accueil réduit au héros statique (nom, accroche, boutons) dans sa carte ; retrait des anciennes sections de l'accueil et de leurs composants s'ils ne servent nulle part ailleurs. Satisfait **AC-1**, **AC-2**, **AC-12**.
2. `CustomEase` « net » et « ressort » dans `lib/gsap.ts` ; `useLettresQuiRoulent` et `useMontee`, branchées sur le préchargeur, le carrousel et le mouvement réduit. Satisfait **AC-3**, **AC-11**.
3. La liste des projets : lignes, couleur (champ ou palette), remplissage, liens, puis `useCapture`. Satisfait **AC-4**, **AC-5**, **AC-6**, **AC-7**, **AC-13**.
4. La méthode et les faits. Satisfait **AC-8**, **AC-9**.
5. `useApparitions` (titre incliné, lignes, cartes), et le saut de ce qui est déjà à l'écran à l'arrivée par le carrousel. Satisfait **AC-10**, **AC-11**.
6. Mobile (960, 760, 520 px), clavier, `npm run design`, Lighthouse, comparaison côte à côte avec la maquette. Satisfait **AC-1**, **AC-13**, **AC-14**.

## Consequences

**Positive** :
- L'accueil correspond à l'écran validé, et Jean-Marc en change les textes, l'ordre et les couleurs dans le Studio.
- Les briques de mouvement existent : les pages 7 à 11 les reprennent sans code d'animation propre.
- Une bonne part des couleurs hors palette disparaît avec les anciennes sections.

**Negative / tradeoffs** :
- Le contenu actuel de l'accueil (services, à propos, stack, contact) n'y est plus ; il reste sur ses pages.
- Cinq champs de plus dans `siteSettings` à remplir dans le Studio (les textes de la maquette servent tant qu'ils sont vides).

**Neutral** :
- La feature 3 « Mouvement de base » se réduit au remplacement du préchargeur et des anciennes révélations sur les autres pages (décision de Jean-Marc, 17/12/2026) : à reporter dans le scope.

## Follow-up

- [ ] Reporter dans le scope (feature 3) que les briques de mouvement naissent ici.
- [ ] Remplir le groupe « Accueil » et les couleurs des projets dans le Studio (les textes de la maquette en repli d'ici là).
- [ ] `/sync` : la règle « une animation de page passe par les briques de `lib/animations/` ».
