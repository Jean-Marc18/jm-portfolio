---
# Le DESIGN.md du portfolio, au format de Google Labs (0.5.0).
# Tiré de ce que le site livrait au 16/12/2026 (web/app/globals.css,
# web/tailwind.config.ts, web/app/layout.tsx, web/components/ui/) :
# il consigne la direction, il ne la change pas.
# Contrôles : npx @google/design.md@0.5.0 lint DESIGN.md, puis
# node .github/scripts/design.mjs (aucune couleur du code hors de cette palette).
version: alpha
name: Portfolio de Jean-Marc Koffi
description: Un portfolio éditorial chaud, papier clair ou nuit tiède, un seul orange qui agit, et des couvertures pastel pour distinguer les projets.
colors:
  # L'accent, nommé par son rôle, et ce qui se pose dessus.
  primary: "#FF5A1F"
  on-primary: "#1A1A18"
  # Le point de disponibilité (StatusDot), son seul emploi.
  success: "#1A9D4D"
  # La teinte des ombres portées et des voiles sur les images, toujours translucide.
  shadow: "#000000"
  light:
    background: "#F7F5F0"
    surface: "#FFFFFF"
    surface-muted: "#EDEAE2"
    inverse: "#1A1A18"
    text: "#1A1A18"
    text-muted: "#6B6961"
    border: "#DDD8CC"
    primary: "#FF5A1F"
  dark:
    background: "#13110E"
    surface: "#1B1814"
    inverse: "#08070A"
    text: "#F4F1EA"
    text-muted: "#9C988C"
    border: "#2D2920"
    primary: "#FF7A47"
  # Les couvertures des projets : un dégradé à 135° d'une teinte claire vers sa soutenue.
  cover:
    green-from: "#D4E8D6"
    green-to: "#A8D6B8"
    peach-from: "#F4E1D4"
    peach-to: "#E8C3A8"
    peach-deep: "#E0AB89"
    blue-from: "#D6E0EA"
    blue-to: "#C5D9E8"
    olive-from: "#E2E8D6"
    olive-to: "#C8D4B5"
    lilac-from: "#E6DCEF"
    lilac-to: "#CDBDE0"
    sand-from: "#EFE6D2"
    sand-to: "#DDCBA6"
  # La bannière de l'accueil, son seul emploi.
  banner:
    dawn: "#FFD9C4"
    mist: "#F4E4D6"
    sage: "#D6E6E0"
typography:
  display-xl:
    fontFamily: Geist
    fontSize: 144px
    fontWeight: 500
    lineHeight: 0.92
    letterSpacing: -0.045em
  display:
    fontFamily: Geist
    fontSize: 104px
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: -0.04em
  display-home:
    fontFamily: Geist
    fontSize: 88px
    fontWeight: 500
    lineHeight: 0.96
    letterSpacing: -0.03em
  stat:
    fontFamily: Geist
    fontSize: 64px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.03em
  title:
    fontFamily: Geist
    fontSize: 40px
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.02em
  lede:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: Geist
    fontSize: 14.5px
    fontWeight: 400
    lineHeight: 1.6
  action:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.2
  label:
    fontFamily: Geist
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0.12em
  signature:
    fontFamily: Labil Grotesk
    fontWeight: 500
    lineHeight: 1
  code:
    fontFamily: ui-monospace
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
spacing:
  # Les pas que le CSS emploie le plus.
  xs: 4px
  sm: 10px
  md: 24px
  lg: 56px
  xl: 80px
  gutter: 56px
rounded:
  focus: 3px
  sm: 10px
  card: 14px
  panel: 18px
  cover: 20px
  full: 9999px
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease
  button:
    duration: 180ms
    delay: 0ms
    timingFunction: ease
  accordion:
    duration: 200ms
    delay: 0ms
    timingFunction: ease-out
  theme-change:
    duration: 250ms
    delay: 0ms
    timingFunction: ease
  reveal:
    duration: 600ms
    delay: 0ms
    timingFunction: ease
components:
  button-primary:
    backgroundColor: "{colors.light.inverse}"
    textColor: "{colors.light.background}"
    typography: "{typography.action}"
    rounded: "{rounded.full}"
    padding: 13px
  button-accent:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.action}"
    rounded: "{rounded.full}"
    padding: 13px
  button-ghost:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.text}"
    typography: "{typography.action}"
    rounded: "{rounded.full}"
    padding: 13px
  pill:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.text-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 7px
  card:
    backgroundColor: "{colors.light.surface-muted}"
    textColor: "{colors.light.text}"
    rounded: "{rounded.card}"
    padding: 24px
  card-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.text}"
    rounded: "{rounded.card}"
    padding: 24px
  status-dot:
    backgroundColor: "{colors.success}"
    rounded: "{rounded.full}"
    size: 7px
  project-cover:
    backgroundColor: "{colors.cover.green-to}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.cover}"
---

# Portfolio de Jean-Marc Koffi

## Overview

Le portfolio présente un développeur à des recruteurs et à des clients. Il doit se lire comme un carnet de travail soigné : du papier clair, une encre presque noire, de grands titres serrés, et un seul orange qui signale ce qui agit. Chaque projet se reconnaît à la couleur de sa couverture.

- **Les mots que le site livre** : chaleureux, éditorial, net, personnel.
- **Ce que ce fichier ne dit pas encore** : les références d'origine, et ce que le site ne doit pas ressembler à. Ils sont à écrire par le propriétaire.

**À trancher par le propriétaire.** Le site retombe sur plusieurs des looks par défaut que nomme la page Design de Maedow Flow : un fond crème chaud (`#F7F5F0`) avec un accent orange (look « crème et terre cuite », sans les titres en sérif) ; en mode sombre, un presque noir tiède avec un seul accent vif ; des dégradés pastel en décor de couverture ; une étiquette en capitales espacées au-dessus des titres. Aucun n'est une faute. Chacun s'assume avec sa raison, inscrite ici, ou se reprend à l'étape Direction. En attendant, ce fichier les consigne sans les valider.

## Colors

- **`primary`**, l'orange, est l'accent : liens actifs et survolés, focus, bouton d'appel, mot mis en valeur d'un titre. Le texte posé dessus est l'encre (`on-primary`, 5,59:1), pas le blanc.
- **Le thème clair** : fond papier (`light.background`), cartes en blanc ou en papier soutenu, encre `#1A1A18` (16,00:1 sur le fond), texte secondaire `#6B6961` (5,05:1 sur le fond, 4,57:1 sur `light.surface-muted`, sa surface la plus défavorable).
- **Le thème sombre** (`html[data-theme="dark"]`) : nuit tiède `#13110E`, texte `#F4F1EA` (16,71:1), texte secondaire `#9C988C` (6,54:1 sur le fond, 6,13:1 sur `dark.surface`), et un orange plus clair (`dark.primary`, 7,29:1 sur le fond).
- **Les sections inversées** (`light.inverse`) posent du blanc et du papier translucides sur l'encre : pastilles, bordures et textes secondaires y sont des transparences de `#FFFFFF`, que le contrôle des couleurs admet.
- **Les couvertures** (`cover`) ne portent que l'encre : 9,92:1 au pire (`lilac-to`).
- **`success`** ne sert qu'au point de disponibilité, un indicateur de 7 px cerclé de sa propre transparence (3,23:1 sur le fond, au-dessus des 3:1 d'un élément d'interface).

## Typography

- **Geist** porte tout le site, chargée par `next/font` (variable `--font-geist`), avec Plus Jakarta Sans en repli. Les titres sont en graisse 500 et très resserrés, de -2 % (`title`) à -4,5 % (`display-xl`) ; ils suivent la largeur de l'écran par `clamp` (le titre de l'accueil de 44 à 88 px, ceux des pages de 44 à 104 px, celui du contact de 56 à 144 px).
- **Labil Grotesk** est la signature : elle n'apparaît que sur la page À propos et dans le pied de page, auto-hébergée dans `web/public/fonts/`.
- **Le texte courant** est à 14,5 px (16 px pour les chapeaux), interligne de 1,5 à 1,65.
- **Les étiquettes** (`label`) sont en capitales, 11 px, espacées de 0,12 em.

## Layout

- Une gouttière de 56 px de chaque côté sur grand écran ; les sections respirent de 80 px en hauteur.
- Les héros des pages sont des grilles à deux colonnes inégales (1,4 à 1,6 fr contre 1 fr), alignées sur le bas.
- Points de rupture : 980 px (passage à une colonne) et 680 px (mobile), plus un réglage au-dessus de 1 025 px.

## Elevation & Depth

Deux ombres seulement, de la teinte `shadow` en transparence : `0 12px 28px` à 6 % en clair et à 40 % en sombre, sous les cartes qui se soulèvent au survol. Un voile du haut vers le bas (de 35 % à 0) assombrit les images qui portent du texte. Le reste de la profondeur se lit par les surfaces et les bordures (`border`).

## Shapes

- `full` : boutons, pastilles, étiquettes, avatars et points.
- `card` (14 px) : les cartes de service et de contenu.
- `panel` (18 px) : les grands blocs des pages.
- `cover` (20 px) : les couvertures de projet et la bannière de l'accueil.
- `sm` (10 px) : les petites vignettes.
- `focus` (3 px) : le contour de focus d'un lien.

## Motion & Micro-interaction

- **Les changements d'état** : couleur d'un lien en `state-change`, bouton en `button` (il se soulève d'un pixel au survol), changement de thème en `theme-change`.
- **Les révélations** (`.pf-reveal`) entrent en `reveal`. Sous `prefers-reduced-motion: reduce`, elles sont affichées d'emblée, sans mouvement.
- **Les accordéons** de la FAQ s'ouvrent en `accordion`.

## Voice & Content Strategy

- Le site est bilingue, français et anglais ; les textes vivent dans les dictionnaires de traduction et dans le CMS (Sanity), pas dans les composants.
- Des phrases courtes et concrètes : ce qui a été construit, pour qui, avec quel résultat.
- Jamais de tiret cadratin pour accoler une incise : deux-points, virgule, parenthèses ou deux phrases.

## Components

Les composants de base vivent dans `web/components/ui/` : `Button`, `ArrowButton` (variantes par défaut, accent et sombre), `Pill` et `Tag` (variantes par défaut, sombre et sur pastel), `Card`, `Label`, `StatusDot`, `Logo`. Les sections des pages vivent dans `web/components/layout/`. Le style passe par les classes préfixées de `globals.css` (`pf-` pour le commun, un préfixe par page : `ho-`, `sv-`, `ap-`, `ct-`, `pj-`, `tv-`), qui lisent les variables du thème.

## Do's and Don'ts

- **À faire** : les variables du thème (`--bg`, `--ink`, `--muted`, `--line`, `--accent`…) dans les composants, jamais une couleur en clair ; une mesure de contraste pour chaque couleur de texte ajoutée, dans les deux thèmes ; un projet, une teinte de couverture.
- **À éviter** : un second accent ; une ombre ailleurs que sous une carte qui se soulève ; du blanc sur l'orange.
- **Écarts connus, à corriger chacun sur sa propre branche** :
  - **Le survol des boutons passe le texte en blanc sur l'orange** (`.pf-btn-primary:hover`, `.pf-btn-light:hover`) : 3,12:1 en clair et 2,58:1 en sombre, sous les 4,5:1 qu'exige un texte de 14 px. L'encre sur l'orange passe (5,59:1 et 6,74:1).
  - **Le lien actif ou survolé prend l'orange en texte** (`.pf-link-active`, `.pf-link:hover`) : 2,86:1 sur le fond clair. En sombre, `dark.primary` passe (7,29:1).
  - **Des rayons hors échelle** : 6, 12 et 24 px, chacun employé une fois.
  - **Les couleurs de shadcn/ui** déclarées dans `web/tailwind.config.ts` (`primary`, `muted`, `card`…) renvoient à des variables que le CSS ne définit pas ; aucun composant ne les emploie. Elles sont à retirer, ou à brancher sur ce thème.
