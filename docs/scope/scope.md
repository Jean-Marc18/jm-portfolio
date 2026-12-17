# Scope: Portfolio de Jean-Marc Koffi

Le portfolio bilingue de Jean-Marc Koffi, pour des clients et des recruteurs. Cette passe migre le site existant vers la direction visuelle validée le 17/12/2026, « La DA de Slush » (`DESIGN.md`, écrans approuvés dans `docs/design/directions/e-da-slush/`, journal dans `docs/design/direction.md`).

**Build approach:** Tracer Bullet (le socle d'abord, puis une page entière à la fois, finie et vérifiée avant la suivante).
**Workflow:** Alpha (`/check verify` après `/develop`, plus `/check design` pour chaque écran). Le niveau de rigueur par défaut du projet. `/architect` reste le premier arrêt conseillé pour une feature qui porte une vraie décision, mais il se saute quand la construction est déjà connue. Chaque feature peut porter son propre niveau (par exemple `· Beta`).

_Ce sont des recommandations pour garder la construction en ordre, pas des obligations. Saute ce qui ne convient pas : si tu sais déjà comment construire une feature, passe par `/develop` sans `/architect`. C'est toi qui décides quand une feature est `done`._

La migration part de la branche de la direction (`feat/direction`) : une seule pull request vers `develop` portera la direction puis la migration, une fois `node .github/scripts/design.mjs` vert. Sans elle, le nouveau `DESIGN.md` rend rouges les anciennes couleurs du code.

## At a glance

| # | Feature | Phase | Status |
|---|---------|-------|--------|
| A | Site bilingue (six pages) | Existant | existing |
| B | Contenu géré dans Sanity | Existant | existing |
| C | Formulaire de contact | Existant | existing |
| 1 | Tokens, polices et contrôle des couleurs | Foundation | done |
| 2 | Retrait du mode sombre | Foundation | planned |
| 3 | Mouvement de base | Foundation | planned |
| 4 | Cadre des pages : navigation, bande, pied de page | Foundation | in-progress |
| 5 | Transition de page en carrousel | Foundation | done |
| 6 | Accueil | Slice 1 | in-progress |
| 7 | Page projet | Slice 2 | planned |
| 8 | Travaux | Slice 3 | planned |
| 9 | Services | Slice 3 | planned |
| 10 | À propos | Slice 3 | planned |
| 11 | Contact | Slice 3 | planned |
| 12 | Recette de la refonte | Slice 4 | planned |

## Existant

### A. Site bilingue (six pages) · existing
Accueil, Travaux, projet (`/projets/[slug]`), Services, À propos, Contact, en français et en anglais, dans l'ancien design. code in `web/app/`, `web/components/`, `web/lib/i18n/`

### B. Contenu géré dans Sanity · existing
Textes, projets et études de cas lus depuis Sanity, avec des valeurs par défaut quand Sanity ne répond pas, et une revalidation à la publication. code in `studio/`, `web/lib/content/`, `web/lib/case-studies/`, `web/app/api/revalidate/`

### C. Formulaire de contact · existing
Envoi du message par courriel (`web/app/api/contact/`, `web/emails/`). Son gabarit de courriel porte encore des couleurs de l'ancien design. code in `web/app/api/contact/`, `web/emails/`

## Foundations

### 1. Tokens, polices et contrôle des couleurs · done
Les valeurs de `DESIGN.md` deviennent les seules du code : couleurs, tailles, espacements, rayons et courbes, servis au CSS et à Tailwind ; les polices Archivo et General Sans remplacent les anciennes. On recopie d'abord le `design.mjs` du kit, qui ne lit plus `docs/design/`.
**Done when:** chaque token de `DESIGN.md` a un nom dans le code et un seul ; les deux polices se chargent sans décalage visible et avec une licence vérifiée ; le gabarit du courriel de contact n'utilise que la palette ; `design.mjs` ne signale plus que ce que les pages restantes doivent migrer.
- [x] Design it (spec): `/architect tokens, polices et contrôle des couleurs`
- [x] Build it: `/develop tokens, polices et contrôle des couleurs`
  - [x] Contrôle du kit et General Sans téléchargée au build, vérifiée par empreinte (AC-4, AC-6)
  - [x] Archivo et General Sans chargées depuis le site, `themeColor` à la palette (AC-3, AC-7)
  - [x] `tokens.css`, thème Tailwind et classes `type-*` (AC-1, AC-2, AC-3)
  - [x] `palette.ts` et gabarit du courriel, puis comparaison des six pages avant et après (AC-5, AC-6, AC-7)
- [x] Verify it: `/check verify tokens, polices et contrôle des couleurs`
Spec : [0001](../specs/0001-tokens-polices-controle-couleurs/index.md) · code dans `web/app/styles/tokens.css`, `web/tailwind.config.ts`, `web/lib/design/palette.ts`, `web/scripts/polices.mjs`

### 2. Retrait du mode sombre
`DESIGN.md` ne déclare qu'un thème : le bouton de thème, `next-themes` et les variantes sombres partent.
**Done when:** plus aucun bouton ni style de thème sombre ; le site s'affiche pareil quel que soit le réglage du système ; le build passe.
- [ ] `/develop retrait du mode sombre`

### 3. Mouvement de base · needs a decision
Les trois courbes (« net », ressort, « vif »), le défilement doux, le chargement (les lettres qui roulent, ce qui monte) et les apparitions au défilement deviennent des briques réutilisables, à la place du préchargeur et des révélations actuels.
**Done when:** une page peut jouer son chargement et ses apparitions sans code d'animation à elle ; avec moins d'animation demandé, tout est visible d'emblée ; aucune durée ni courbe hors de `DESIGN.md`.
- [ ] Design it (spec): `/architect mouvement de base`

### 4. Cadre des pages : navigation, bande, pied de page · in-progress
Ce qui entoure chaque page dans les écrans approuvés : la carte de page sur fond noir, la bande « Disponible pour de nouveaux projets », la navigation en pastilles à deux faces avec le logo (le portrait de Jean-Marc en noir et blanc), qui s'escamote au défilement, et le pied de page avec sa bande de tuiles.
**Done when:** le cadre correspond aux écrans approuvés, côte à côte, à 1440 et à 390 px ; la navigation se mène au clavier avec un focus visible ; la page en cours garde sa face de couleur ; FR et EN.
- [x] `/develop cadre des pages`
- [x] Verify it: `/check design` sur le cadre (Approve, `docs/reviews/2026-12-17-feat-cadre-des-pages-design.md`)

code: `web/components/layout/frame/`, `web/components/ui/FlipPill.tsx`, `web/app/styles/frame.css`

### 5. Transition de page en carrousel · done
Au clic sur un lien interne, la page devient une carte et recule ; la vraie page suivante arrive par la droite dans le carrousel, puis reprend l'écran. Rien ne s'intercale entre les deux. Avec le routeur de Next.js, sans iframe.
**Done when:** le passage entre deux pages ne montre que la page qui part et celle qui arrive, sans écran vide ni clignotement ; le retour arrière du navigateur fonctionne ; avec moins d'animation demandé, un fondu de 0,3 s ; l'URL, le titre et le focus suivent la nouvelle page.
- [x] Design it (spec): `/architect transition de page en carrousel`
- [x] Build it: `/develop transition de page en carrousel`
  - [x] Essai : déclencheur de la racine et retour arrière animable ou non (AC-1, AC-3)
  - [x] Le carrousel de l'aller, la nav qui monte et descend, `PageLink` partout (AC-1, AC-2, AC-10, AC-11)
  - [x] `TransitionPilot` : la page arrive complète, Lenis, verrou, haut de page, focus sur le `h1` (AC-4, AC-7, AC-8, AC-9)
  - [x] Le retour direct (essai), le fondu réduit, le signal d'attente, retrait de l'ancienne transition (AC-3, AC-5, AC-6)
- [x] Verify it: `/check verify transition de page en carrousel`
Spec : [0002](../specs/0002-transition-de-page-en-carrousel/index.md) · code dans `web/components/layout/frame/TransitionPilot.tsx`, `web/components/ui/PageLink.tsx`, `web/app/styles/transition.css`, `web/lib/animations/cover.ts`

## Slice 1: Accueil

### 6. Accueil · in-progress
Le héros (le nom en capitales condensées, l'accroche « Je construis vos applications avec des agents IA, et je m'en porte garant. », deux boutons), les projets en lignes qui se remplissent de leur couleur au survol, la méthode, les cartes de faits. La capture au survol des lignes reste ; Jean-Marc hésite encore à la garder.
**Done when:** l'accueil correspond à l'écran approuvé, côte à côte, à 1440 et à 390 px ; textes en FR et en EN ; contenu de Sanity, et valeurs par défaut quand Sanity ne répond pas ; aucune couleur hors palette dans ses fichiers.
- [x] Design it (spec): `/architect accueil`
- [ ] Build it: `/develop accueil`
  - [x] Le fil Sanity → page : champs (couleur des projets, groupe « Accueil »), repli, héros statique, anciennes sections retirées (AC-1, AC-2, AC-12)
  - [ ] Les briques de mouvement : lettres qui roulent, montée, apparitions, capture (AC-3, AC-10, AC-11)
  - [ ] Les projets en lignes, la méthode et les faits (AC-4 à AC-9, AC-13)
  - [ ] Mobile, clavier, couleurs, Lighthouse, côte à côte avec la maquette (AC-1, AC-13, AC-14)
- [ ] Verify it: `/check verify accueil`, puis `/check design` sur l'accueil

Spec : [0003](../specs/0003-accueil/index.md) · Code : `web/components/layout/accueil/`, `web/app/styles/accueil.css`

## Slice 2: Page projet

### 7. Page projet
L'étude de cas d'un projet dans la direction E : le retour vers tous les projets, le titre géant, le résumé, les puces, le grand visuel sur la couleur du projet, les sections du récit.
**Done when:** la page de Maedow correspond à l'écran approuvé, côte à côte, à 1440 et à 390 px ; les autres projets s'affichent dans la même composition ; FR et EN ; aucune couleur hors palette.
- [ ] `/develop page projet`

## Slice 3: Les autres pages

Sans écran approuvé : elles se composent depuis `DESIGN.md` et ses composants, et passent `/check design`.

### 8. Travaux
La liste de tous les projets, en lignes comme sur l'accueil.
**Done when:** chaque projet a sa ligne, sa couleur et son lien vers sa page ; FR et EN ; `/check design` sans constat bloquant.
- [ ] `/develop travaux`

### 9. Services
Ce que Jean-Marc propose, dans les cartes et les titres de la direction.
**Done when:** les services se lisent dans les composants de `DESIGN.md` ; FR et EN ; `/check design` sans constat bloquant.
- [ ] `/develop services`

### 10. À propos
Le parcours et la méthode de Jean-Marc, avec son portrait à sa taille normale (la règle « pas de photo en grand » ne vise que l'accueil).
**Done when:** la page suit `DESIGN.md` ; ses couleurs n'existent plus en dur (aujourd'hui deux écarts) ; FR et EN ; `/check design` sans constat bloquant.
- [ ] `/develop à propos`

### 11. Contact
Le formulaire de contact dans la direction E, avec ses états (envoi, réussite, erreur).
**Done when:** chaque champ a son libellé, son focus visible et son message d'erreur ; l'envoi marche toujours ; FR et EN ; `/check design` sans constat bloquant.
- [ ] `/develop contact`

## Slice 4: Recette

### 12. Recette de la refonte
Le tour complet avant l'unique pull request vers `develop`.
**Done when:** `node .github/scripts/design.mjs` ne signale rien ; `npm run verify` passe ; Lighthouse 95 ou plus et contrastes WCAG AA sur les six pages ; le site s'affiche en entier quand Sanity ne répond pas.
- [ ] `/check verify recette de la refonte`

## Deferred
Hors de cette passe, gardé pour que le plan reste honnête.
- **Mode sombre** : retiré avec la refonte ; à rouvrir par `/direction` s'il revient, car `DESIGN.md` devrait d'abord le déclarer · needs a decision
- **Écrans approuvés des autres pages** : un tour de `/direction` pour Travaux, Services, À propos et Contact, si leur composition depuis `DESIGN.md` ne convainc pas

## Legend

**The decision box.** Every feature carries exactly one, the sub-task whose label ends with `(spec)`. Its wording varies (`Design it (spec)` normally, `Decide the stack (spec)` on Stack & architecture), so skills locate it by that `(spec)` suffix, never by an exact label. Every other box is an execution box and `/architect` never ticks one.

**Feature lifecycle**: the scope updates as a feature moves; each row is what it shows and who sets it:

| State | Set by | The feature shows |
|---|---|---|
| `planned` · needs a decision | `/scope` | one box: `Design it (spec): /architect <feature>` |
| `in-progress` (designed) | **`/architect` at spec capture** | `Design it` ticked; spec linked; `Build it: /develop <feature>` + **2 to 5 milestones**; the tier's closing boxes (`Verify it` Alpha+, `Test it` Beta+, `Review it` + `Document it` GA); any surfaced follow-up enrolled |
| `in-progress` (building) | `/develop` | milestone sub-boxes tick one by one; code pointer filled |
| `in-progress` (verified) | `/check verify` | `Build it` + milestones ticked; `Verify it` ticked |
| `done` | **you, when you decide it is** (any skill sets it when you say so); `/sync` reconciles | boxes you ran ticked, skipped ones marked skipped; the tier's last stage (`Prototype` → after `/develop`; `Alpha` → after `/check verify`; `Beta`/`GA` → after `/test`) is the suggested point to call it done; `/sync` captures conventions |

- **Next step** = the first unticked box (always a command or a tracked milestone).
- **needs a decision** = run `/architect` first; otherwise straight to `/develop` (or `/audit` for standards & tooling). The tag drops once the spec is captured.
- **Atomic build tasks live in the spec's `## Build plan`, not here**: the scope carries only the milestone rollup.
- **Status** `planned` → `in-progress` → `done`, plus `existing` (pre-workflow) and `dropped` (de-scoped, kept for history).
- **Approach tag** beside a heading (e.g. `· Facade`) overrides the project default for that feature; no tag = inherits it.
- **Workflow tier tag** beside a heading (e.g. `· GA`, `· Prototype`) sets that one feature's rigor above or below the project default; no tag inherits the default. It decides the feature's check boxes and each skill's next suggestion.
- **Workflow** (header line) is the project default, what runs after `/develop`: **Prototype** = nothing (trust develop's own build time self check); **Alpha** = `/check verify`; **Beta** = `/check verify` then `/test`; **GA** = adds a fresh model `/check review` then `/document`. A feature built on an unratified decision (an `Assumed` spec) stays flagged, but that never blocks `done`.
- **Pointer line** (`spec <n> · code in <path>`): the spec link added by `/architect`, the code path by `/develop`.
