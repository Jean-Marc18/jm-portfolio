---
# Le DESIGN.md du portfolio, au format de Google Labs (0.5.0).
# Tiré de la direction validée par Jean-Marc le 17/12/2026, « La DA de Slush » :
# docs/design/direction.md, écrans approuvés dans docs/design/directions/e-da-slush/.
# Les valeurs viennent de ces écrans, pas du premier plan.
# Contrôles : npx @google/design.md@0.5.0 lint DESIGN.md, puis
# node .github/scripts/design.mjs (aucune couleur du code hors de cette palette).
version: alpha
name: Portfolio de Jean-Marc Koffi
description: Des cartes aux coins très arrondis posées sur du noir, six couleurs franches en aplats, des titres en capitales condensées ultra grasses, et un mouvement à ressort partout.
colors:
  # L'action principale (Contact, Me contacter) : une pastille noire.
  primary: "#000000"
  on-primary: "#FFFFFF"
  # Le fond de page, visible entre les cartes et sous le pied de page.
  background: "#000000"
  on-background: "#FFFFFF"
  on-background-muted: "#C8C8D0"
  # Les cartes : blanche (projets, page projet), bleu pâle (haut de l'accueil, méthode).
  surface: "#FFFFFF"
  surface-tint: "#DCEEFF"
  text: "#000000"
  text-muted: "#4A4A55"
  # Les filets et les contours des pastilles, toujours 2 px.
  border: "#000000"
  # Les six couleurs franches : une par projet, la face des pastilles, les
  # cartes de faits, les tuiles du pied de page, les panneaux de la transition.
  accent:
    blue: "#4DA2FF"
    yellow: "#FFD731"
    lavender: "#E9CCFF"
    green: "#55DB9C"
    orange: "#FB4903"
    violet: "#5C4ADE"
  # Le texte sur une couleur franche : noir, sauf sur le violet.
  on-accent: "#000000"
  on-violet: "#FFFFFF"
typography:
  # Archivo pour les titres (largeur 62 %, graisse 900, capitales), General Sans pour le reste.
  display:
    fontFamily: Archivo
    fontSize: 290px
    fontWeight: 900
    lineHeight: 0.8
  title-xl:
    fontFamily: Archivo
    fontSize: 150px
    fontWeight: 900
    lineHeight: 0.86
  project-name:
    fontFamily: Archivo
    fontSize: 124px
    fontWeight: 900
    lineHeight: 0.86
  title:
    fontFamily: Archivo
    fontSize: 104px
    fontWeight: 900
    lineHeight: 0.86
  stat:
    fontFamily: Archivo
    fontSize: 72px
    fontWeight: 900
    lineHeight: 0.86
  lede:
    fontFamily: General Sans
    fontSize: 34px
    fontWeight: 500
    lineHeight: 1.15
  body:
    fontFamily: General Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  action:
    fontFamily: General Sans
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.02em
  # Les boutons de 52 px (pied de page, haut de l'accueil) : action, un cran plus grand.
  action-lg:
    fontFamily: General Sans
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.02em
  # Les pastilles de navigation sous 760 px.
  action-sm:
    fontFamily: General Sans
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.02em
  # Les liens du pied de page.
  small:
    fontFamily: General Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: General Sans
    fontSize: 11px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: 0.04em
spacing:
  # La marge de page sépare aussi deux cartes ; le reste suit des multiples de 4.
  page-margin: 12px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  section: 96px
rounded:
  media: 16px
  tile: 28px
  card: 40px
  full: 9999px
motion:
  # Trois courbes : « net » (départ lent, arrivée nette) pour ce qui se déplace,
  # le ressort, qui dépasse d'environ 14 % puis se pose, pour ce qui apparaît,
  # et « vif » (réponse immédiate) pour les survols. Le format n'accepte pas
  # linear() avec des points : le ressort s'écrit ici en cubic-bezier, qui
  # dépasse sans rebondir ; la courbe exacte du code est donnée dans « Motion ».
  default:
    duration: 525ms
    delay: 0ms
    timingFunction: cubic-bezier(0.65, 0.05, 0, 1)
  flip:
    duration: 850ms
    delay: 0ms
    timingFunction: cubic-bezier(0.34, 1.56, 0.64, 1)
  fill:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.9, 0.2, 1)
  enter:
    duration: 850ms
    delay: 0ms
    timingFunction: cubic-bezier(0.34, 1.56, 0.64, 1)
  # Le fondu d'une face de pastille pendant qu'elle bascule.
  fade:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0, 0, 0.58, 1)
  # Le tour entier du logo et du rond de langue au survol.
  spin:
    duration: 1000ms
    delay: 0ms
    timingFunction: cubic-bezier(0.34, 1.56, 0.64, 1)
  page-transition:
    duration: 1450ms
    delay: 0ms
    timingFunction: cubic-bezier(0.65, 0.05, 0, 1)
components:
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.card}"
    padding: 64px
  card-tint:
    backgroundColor: "{colors.surface-tint}"
    textColor: "{colors.text}"
    rounded: "{rounded.card}"
    padding: 64px
  band:
    backgroundColor: "{colors.accent.lavender}"
    textColor: "{colors.text}"
    typography: "{typography.label}"
    height: 30px
  nav-pill:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.action}"
    rounded: "{rounded.full}"
    padding: 18px
    height: 40px
  nav-pill-face:
    backgroundColor: "{colors.accent.blue}"
    textColor: "{colors.on-accent}"
    typography: "{typography.action}"
    rounded: "{rounded.full}"
    padding: 18px
    height: 40px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.action-lg}"
    rounded: "{rounded.full}"
    padding: 26px
    height: 52px
  button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.action-lg}"
    rounded: "{rounded.full}"
    padding: 26px
    height: 52px
  logo:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.full}"
    size: 46px
  # Les ronds de la navigation : la langue, et le « + » sous 520 px.
  nav-round:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    size: 40px
  project-line:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.project-name}"
    padding: 22px
  project-line-hover:
    backgroundColor: "{colors.accent.green}"
    textColor: "{colors.on-accent}"
    typography: "{typography.project-name}"
    padding: 22px
  project-preview:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.media}"
    width: 330px
  fact-card:
    backgroundColor: "{colors.accent.yellow}"
    textColor: "{colors.on-accent}"
    typography: "{typography.stat}"
    rounded: "{rounded.tile}"
    padding: 28px
  fact-card-orange:
    backgroundColor: "{colors.accent.orange}"
    textColor: "{colors.on-accent}"
    typography: "{typography.stat}"
    rounded: "{rounded.tile}"
    padding: 28px
  fact-card-violet:
    backgroundColor: "{colors.accent.violet}"
    textColor: "{colors.on-violet}"
    typography: "{typography.stat}"
    rounded: "{rounded.tile}"
    padding: 28px
  project-summary:
    textColor: "{colors.text-muted}"
    typography: "{typography.body}"
  divider:
    backgroundColor: "{colors.border}"
    height: 2px
  footer:
    backgroundColor: "{colors.background}"
    textColor: "{colors.on-background}"
    typography: "{typography.title}"
  footer-link:
    backgroundColor: "{colors.background}"
    textColor: "{colors.on-background-muted}"
    typography: "{typography.small}"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.action}"
    rounded: "{rounded.full}"
    padding: 14px
---

# Portfolio de Jean-Marc Koffi

## Overview

Le portfolio d'un développeur qui construit des produits complets en dirigeant des agents IA, pour des clients et des recruteurs à égalité. Il doit laisser l'impression d'un travail vivant et joueur, mais net : six couleurs franches, des titres énormes, et chaque geste répond avec un ressort. Jean-Marc y est celui qui orchestre ; les projets sont la preuve.

- **Les mots du brief** : cool, dynamique, vivant ; joueur ; net, précis ; chaleureux, humain.
- **Ne doit pas ressembler à** : le crème et l'orange de Claude, rejetés par Jean-Marc (« cette couleur-là propre à Claude que je n'aime pas ») ; aucun des looks par défaut d'un agent : le fond presque noir avec un seul accent acide, le journal, le kit SaaS, l'habillage de gabarit.
- **Référence retenue** : Slush (<https://slush.app/>), seule référence depuis le 17/12/2026. On lui prend sa manière : les cartes arrondies sur fond noir, la bande qui défile, les capitales condensées, la palette franche, les pastilles à deux faces, les deux courbes, les apparitions et la transition de page en carrousel. On ne lui prend ni ses illustrations 3D, ni ses icônes animées, ni ses textes, ni son logo, ni son code : tout est recodé.
- **Écartées en route** : Agentcard (le pied de page bleu) et l'étude « Stimulate » de Daniel Sun (le récit de la page projet), mises de côté quand Slush est devenue la seule référence.

## Colors

- **`background`** (noir) : le fond de page, visible en fines bandes de 12 px entre les cartes et sous le pied de page. Aucun contenu ne s'y pose, sauf le pied de page, en `on-background` (blanc, 21:1) et `on-background-muted` (`#C8C8D0`, 12,63:1).
- **`surface`** (blanc) : la carte des projets et la page projet. Texte `text` (noir, 21:1) ou `text-muted` (`#4A4A55`, 8,74:1).
- **`surface-tint`** (bleu pâle) : la carte du haut de l'accueil et celle de la méthode. Noir dessus 17,72:1, `text-muted` 7,38:1.
- **`primary`** (noir) : l'action principale, Contact et Me contacter. Blanc dessus, 21:1.
- **`accent`**, six couleurs franches, toujours en aplats, jamais en texte : bleu `#4DA2FF`, jaune `#FFD731`, lavande `#E9CCFF`, vert `#55DB9C`, orange `#FB4903`, violet `#5C4ADE`. Chaque projet en reçoit une, qu'il garde partout : Maedow vert, Ciblea lavande, Maedow Flow bleu, Maedow Arch jaune, PIPV-PPED orange, e-Panacee violet. Un nouveau projet prend une couleur de cette liste ; s'il en faut une septième, elle entre ici d'abord, mesurée.
- **`on-accent`** (noir) sur bleu 7,93:1, jaune 15,02:1, lavande 14,55:1, vert 12,00:1, orange 6,06:1. **`on-violet`** (blanc) sur violet 6,02:1. Écartés : le blanc sur l'orange (3,47:1) et le noir sur le violet (3,49:1).

Pas de mode sombre : le noir est déjà le fond de page, et les cartes restent claires.

Seule couleur hors palette : les drapeaux du rond de langue, aux couleurs officielles de leur pays. Elles ne servent à rien d'autre.

## Typography

- **Archivo** (Google Fonts, OFL), en capitales, largeur 62 % (`font-stretch: 62%`), graisse 900, interlignage serré (0,8 à 0,86) : tous les titres. Elle remplace Lateral, la police de Slush, payante. L'italique sert aux titres qu'on veut en mouvement (la méthode, les cartes de faits, les tuiles du pied de page, le projet suivant).
- **General Sans** (Fontshare, licence ITF FFL), de 400 à 700 : le texte, les pastilles, les étiquettes. Elle remplace Aeonik Pro, payante.
- Les tailles de l'en-tête sont les maximums ; chaque titre suit la largeur de l'écran entre un minimum et ce maximum (`clamp()`) : `display` de 64 à 290 px pour le nom (jusqu'à 330 px pour le titre d'une page projet), `title-xl` de 54 à 150 px, `project-name` de 44 à 124 px, `title` de 48 à 104 px, `stat` de 38 à 72 px, `lede` de 22 à 34 px. Le corps reste à 18 px (19 px dans le récit d'une page projet).
- `action`, `action-lg`, `action-sm` et `label` s'écrivent en capitales. `action-lg` sert aux boutons de 52 px, `action-sm` aux pastilles de navigation sous 760 px, `small` aux liens du pied de page.

## Layout

- La page est une pile de cartes, chacune à 12 px des bords de l'écran et de sa voisine, sur le fond noir. Une bande lavande de 30 px défile tout en haut.
- Le contenu d'une carte tient dans 1320 px, centré, avec des marges intérieures de 20 à 64 px sur les côtés et de 64 à 140 px en haut et en bas.
- Le texte courant ne dépasse pas 34 caractères dans les résumés et reste sous 70 dans le récit.
- La navigation est fixe : le rond du logo à gauche, les pastilles à droite, puis le rond de langue et Contact, à 24 px du bord haut et des bords latéraux de la première carte (16 px sous 760 px). Les pastilles gardent 40 px de haut à toutes les largeurs.
- Les projets se listent en lignes sur toute la largeur de la carte blanche : nom, phrase, année ; un filet noir de 2 px entre deux lignes.
- Points de rupture : 960 px (les cartes de faits passent de quatre à deux colonnes), 760 px (les lignes de projets passent la phrase sous le nom, les rayons de carte tombent à 1,6em), 520 px (les cartes de faits sur une colonne ; la navigation garde le rond « + », le rond de langue et Contact, et le « + » fait entrer Travaux, Services et À propos par la droite, sur une seconde ligne). Lisible dès 320 px.

## Elevation & Depth

Une seule ombre, dure et noire, décalée vers le bas à droite sans flou : `8px 8px 0` sur les captures (10 px sur le grand visuel d'une page projet). Elle ne sert qu'aux captures d'écran des projets. Le reste se lit par les aplats de couleur, les contours noirs de 2 px et la profondeur des animations.

## Shapes

- `card` (40 px, 1,6em en mobile) : les cartes de page.
- `tile` (28 px) : les cartes de faits et les tuiles du pied de page (22 px).
- `media` (16 px) : les captures, avec un contour noir de 3 px.
- `full` : les pastilles, les boutons, le logo, les puces.

## Motion & Micro-interaction

GSAP 3.15.1 (ScrollTrigger, SplitText, CustomEase) et Lenis 1.3.31 pour le défilement doux. Trois courbes : `default` (« net », `cubic-bezier(0.65, 0.05, 0, 1)`) pour ce qui se déplace, le ressort de `flip` et `enter` pour ce qui apparaît, et « vif » (`cubic-bezier(0.2, 0.9, 0.2, 1)`) pour les survols, qui doivent répondre tout de suite. Le ressort exact, celui du code, dépasse d'environ 14 % puis se pose ; en CSS : `linear(0, 0.5737 7.6%, 0.8382 11.87%, 0.9463 14.19%, 1.0292 16.54%, 1.0886 18.97%, 1.1258 21.53%, 1.137 22.97%, 1.1424 24.48%, 1.1423 26.1%, 1.1366 27.86%, 1.1165 31.01%, 1.0507 38.62%, 1.0219 42.57%, 0.9995 46.99%, 0.9872 51.63%, 0.9842 58.77%, 1.0011 81.26%, 1)`. Le `cubic-bezier` de l'en-tête n'en est qu'une approximation, faute de mieux dans le format.

- **Chargement** : les lettres du nom roulent comme une machine à sous ; l'accroche et les boutons montent de 3em ; la navigation tombe du haut. Sur une page projet, les lettres du titre glissent une à une en partant de la dernière.
- **Survol des pastilles** (`flip`, le fondu des faces en `fade`) : la face blanche bascule en 3D vers le haut, la face de couleur monte avec le ressort. La page en cours garde sa face de couleur, son libellé souligné pour se reconnaître sans la couleur. Le rond du logo et celui de la langue font un tour entier (`spin`).
- **Menu « + »** (sous 520 px) : au toucher, Travaux, Services et À propos entrent par la droite avec le ressort, l'un après l'autre à 30 ms d'écart, en partant du dernier ; le « + » tourne d'un quart de tour et devient « − ». Échap, un toucher ailleurs ou un changement de page le referment.
- **Survol d'une ligne de projet** (`fill`) : la ligne se remplit de la couleur du projet depuis le bas en 0,25 s, sur toute sa hauteur, filets du haut et du bas compris, sans arrondi ; la capture du projet sort au-dessus de la ligne avec le ressort, puis suit le curseur à l'horizontale. Pas de capture sur un écran tactile.
- **Défilement** : la navigation escamote ses pastilles en descendant (le logo et Contact restent) et les rend en remontant, l'une après l'autre à 30 ms d'écart, ou dès que l'une reçoit le focus du clavier ; les titres arrivent ligne par ligne en pivotant ; les lignes de projets arrivent l'une après l'autre ; la bande du haut et les tuiles du pied de page changent de sens avec le défilement. Un bouton au bord droit de la bande arrête et relance les deux.
- **Transition de page** (`page-transition`, 1,45 s) : la page devient une carte et recule ; la page suivante, la vraie, arrive par la droite dans le carrousel pendant que l'autre sort à gauche, puis reprend tout l'écran. Rien ne s'intercale entre les deux : ni carte de couleur, ni écran noir. La navigation remonte au départ et tombe à l'arrivée ; ce qui était déjà à l'écran dans la carte ne se rejoue pas. La page suivante se charge dès le survol du lien, pour être prête au clic.
- **Moins d'animation** (`prefers-reduced-motion: reduce`) : plus de défilement doux, aucune bascule ni apparition, tout est visible d'emblée ; la transition de page devient un fondu de 0,3 s.

## Voice & Content Strategy

- Le site vouvoie (« Je construis vos applications avec des agents IA, et je m’en porte garant »). Français d'abord, anglais à égalité.
- Jean-Marc est le sujet : c'est lui qui dirige les agents. Jamais une phrase où les agents font le travail à sa place.
- Des phrases courtes, deux au plus dans une accroche, qui se comprennent à la première lecture : pas de raccourci qui demande au lecteur de reconstituer le sens. Les titres sont des noms ou des questions, pas des slogans de produit.
- Aucun chiffre ni résultat inventé : une section sans matière le dit (« résultats à écrire »).

## Components

- **Carte** (`card`, `card-tint`) : un bloc de page, blanc ou bleu pâle ; ou couleur franche pour une carte de projet (le grand visuel vert de Maedow, le projet suivant en lavande).
- **Bande** (`band`) : le texte de disponibilité (réglages du Studio) qui défile en haut, en lavande, avec son bouton pause au bord droit.
- **Pastille de navigation** (`nav-pill`, `nav-pill-face`) : deux faces empilées, blanche devant, de couleur derrière ; Contact en noir avec une face lavande. Focus visible : la face de couleur, comme au survol, et un contour violet de 3 px.
- **Ronds de navigation** (`nav-round`) : 40 px, contour noir de 2 px. Le rond de langue porte le drapeau de l'autre langue (britannique sur la page française, français sur la page anglaise) ; le « + » n'apparaît que sous 520 px.
- **Boutons** (`button`, `button-primary`) : la même bascule que les pastilles, en 52 px de haut.
- **Logo** (`logo`) : la photo de Jean-Marc, en noir et blanc, dans un rond de 46 px (40 px en mobile), cernée d'un contour noir de 2 px, recadrée sur le visage. Le noir de `primary` ne se voit que le temps qu'elle charge.
- **Ligne de projet** (`project-line`, `project-line-hover`, `project-summary`, `project-preview`) : nom, phrase en `text-muted`, année ; au survol ou au focus, la couleur du projet et sa capture.
- **Carte de fait** (`fact-card`, `fact-card-orange`, `fact-card-violet`) : un chiffre ou un mot en `stat`, une phrase en bas, sur une couleur franche.
- **Puce** (`chip`) : rôle, année, technologies d'un projet, contour noir ; la puce d'état (« Beta gratuite ») prend la couleur du projet.
- **Filet** (`divider`) : 2 px noirs entre deux lignes de projets.
- **Pied de page** (`footer`, `footer-link`) : sur le fond noir, le titre d'appel (réglages du Studio), deux boutons, les liens soulignés, puis le nom en tuiles de couleur qui défilent.

## Do's and Don'ts

- **À faire** : écrire les noms de projets en capitales condensées. <!-- Jean-Marc, 17/12/2026 : « Capitales condensées ». --> Choix de Jean-Marc, raison non donnée.
- **À faire** : lister les projets en lignes, une par projet, sur toute la largeur. <!-- Jean-Marc, 17/12/2026, tour 4 : « je veux que ce soit en ligne comme sur l'inspiration du bleu ». --> Choix de Jean-Marc, raison non donnée.
- **À faire** : au survol, remplir la ligne d'un projet de la couleur de ce projet. <!-- Jean-Marc, 17/12/2026, tour 1 : « De la couleur du projet ». --> Choix de Jean-Marc, raison non donnée.
- **À faire** : un remplissage au survol rapide, qui couvre toute la ligne, filets compris. <!-- Jean-Marc, 17/12/2026, tour 5 : « Le remplissage de background est un peu trop lent à mon goût. Et ce serait bien que la couleur remplisse bien sans les bordures en haut en bas ». --> Choix de Jean-Marc, raison non donnée.
- **À faire** : une transition qui mène directement à la page suivante : le carrousel montre la page qui part et celle qui arrive, rien d'autre entre les deux. <!-- Jean-Marc, 17/12/2026, tour 5 : « Normalement, ça doit aller directement sur la prochaine page. On ne doit pas voir la séparation de la page noire » ; tour 6 : « Juste, on quitte une page, l'animation envoie directement à l'autre page ». --> Raison de Jean-Marc : la transition doit mener directement à la page suivante.
- **À faire** : une accroche qui se comprend à la première lecture. <!-- Jean-Marc, 17/12/2026, tour 5 : « Je dirige les agents, vos apps tiennent. Pour moi, ça n'a pas de sens ». --> Raison de Jean-Marc : sinon, elle n'a pas de sens pour qui la lit.
- **À faire** : donner du jeu à la navigation dans la carte qui la porte, jamais collée à son bord. <!-- Jean-Marc, 17/12/2026, tour 4 : « Sépare la navbar du haut du site parce que j'ai l'impression que c'est un peu trop collé ». --> Raison de Jean-Marc : collée, elle paraît à l'étroit.
- **À faire** : écrire chaque texte avec Jean-Marc pour sujet, celui qui dirige les agents. <!-- Jean-Marc, 17/12/2026 : « le texte fait comme si ce sont les agents qui font mon travail et non le fait que je les orchestre afin d'avoir des apps de qualité et solides ». --> Raison de Jean-Marc : c'est lui qui conduit, la qualité et la solidité viennent de son orchestration.
- **À faire** : sous 520 px, un rond « + » qui fait entrer les pastilles, comme sur Slush. <!-- Jean-Marc, 17/12/2026, construction de la feature 4 : « Le cercle avec le + comme sur le site d'inspiration ». --> Choix de Jean-Marc, raison non donnée.
- **À faire** : la langue suit d'abord celle du navigateur, puis se change d'un rond au drapeau dans la navigation. <!-- Jean-Marc, 17/12/2026, construction de la feature 4 : « Traduction automatique en fonction de la langue du navigateur » ; « Ne fais pas le switcher de langue de cette façon » (des mots dans le pied) ; choix « Dans la navigation » ; « Tu peux mettre des flag ». --> Choix de Jean-Marc, raison non donnée.
- **À éviter** : une photo de Jean-Marc en grand sur l'accueil ; elle n'y paraît qu'en logo. <!-- Jean-Marc, 17/12/2026 : « Mais sans ma photo » ; tour 6 : « pour le logo, au lieu de mettre jmk la même photo ». --> Choix de Jean-Marc, raison non donnée ; ailleurs sur le site, à lui demander.
- **À éviter** : des captures de projets en décor dans le haut de l'accueil. Seuls des objets 3D ou du même genre y auraient leur place. <!-- Jean-Marc, 17/12/2026, tour 3 : « si tu n'as pas objets 3D ou du genre retire les carrés d'images de projets ». --> Choix de Jean-Marc, raison non donnée.
- **À éviter** : le crème et l'orange. <!-- Jean-Marc, 16/12/2026 : « cette couleur-là propre à Claude que je n'aime pas. L'orange et la couleur crème là. » --> L'orange franc `#FB4903` reste, en aplat, pour un projet et une carte de fait : ce n'est ni un accent unique ni posé sur du crème.
- **À éviter** : du texte en couleur franche, ou une couleur hors de cette palette sans passer d'abord par ce fichier.
- **À éviter** : reprendre les illustrations, les icônes animées, les textes, le logo ou le code de Slush.
- **Écarts assumés** : le fond de page noir. C'est l'un des looks par défaut (fond presque noir avec un accent acide), gardé parce que Slush, choisie par Jean-Marc, le porte : ici le noir n'est que l'espace entre des cartes claires, et la couleur vient en masses, six teintes, jamais un accent seul.
- **Écarts assumés** : des titres de 290 px et plus, en capitales serrées. Lisibilité moindre sur les mots longs, gardée parce que c'est la typo que Jean-Marc a retenue de Slush (« La typo condensée »). Un titre long passe en `title`, jamais coupé au milieu d'un mot.
