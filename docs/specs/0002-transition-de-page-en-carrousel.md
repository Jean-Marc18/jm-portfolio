# 0002. Transition de page en carrousel par les View Transitions

**Date**: 2026-12-17
**Status**: In Progress

## Summary

Quand on change de page, la page qui part rétrécit en carte et glisse à gauche, pendant que la vraie page suivante entre par la droite puis reprend l'écran, en 1,45 s. On s'appuie sur les View Transitions du navigateur (il photographie l'ancienne page et anime la nouvelle), branchées sur le routeur de Next.js : pas d'iframe, pas de copie de page, et l'ancienne page reste affichée tant que la nouvelle n'est pas prête. Le retour arrière joue le carrousel à l'envers, « moins d'animation » donne un fondu de 0,3 s, et un navigateur trop ancien change simplement de page.

## Context

La direction validée (`DESIGN.md`, mouvement `page-transition`, et `docs/design/direction.md`) veut une transition où rien ne s'intercale : ni carte de couleur (essayée puis rejetée : « on quitte une page, l'animation envoie directement à l'autre page »), ni écran noir. Les aperçus de direction l'ont simulée avec une iframe ; le produit doit passer par le routeur de Next.js.

Le site tourne sur Next 16.2 (App Router), React 19.3.1, GSAP et Lenis. Une ancienne `PageTransition` (rideau GSAP de couleur) est commentée dans `web/app/layout.tsx`. Les intros des pages (`useSplitIntro`, `Reveal`) savent déjà attendre la fin d'un recouvrement via `web/lib/animations/cover.ts`.

Les contraintes qui pèsent : la page qui arrive doit être la vraie page, pas un visuel ; le retour du navigateur doit marcher ; l'URL, le titre et le focus doivent suivre ; « moins d'animation » doit être respecté ; et le site doit rester utilisable dans un navigateur sans support.

## Requirements

**User stories**:
- En tant que visiteur, je veux passer d'une page à l'autre sans écran vide, pour sentir un seul site qui se déplace plutôt qu'une suite de chargements.
- En tant que visiteur au clavier ou au lecteur d'écran, je veux savoir où j'arrive et reprendre la navigation depuis le contenu de la nouvelle page.
- En tant que visiteur sensible au mouvement, je veux une transition courte et sans déplacement.

**Acceptance criteria**:
- **AC-1**: Un clic sur un lien interne vers une autre page joue le carrousel en 1,45 s et en trois temps. D'abord 0,35 s : l'écran visible rétrécit à 80 % et prend les coins arrondis de la carte. Puis 0,7 s : il part vers la gauche pendant que la nouvelle page, en carte de 80 %, entre par la droite. Enfin 0,4 s : la nouvelle carte reprend tout l'écran. Autour des cartes, on voit le fond noir du site ; jamais d'écran vide, de carte de couleur ni de clignotement.
- **AC-2**: Ce qui recule est tout l'écran visible au moment du clic (bande, carte ou pied selon le défilement). La navigation n'en fait pas partie : elle monte au départ et redescend à l'arrivée.
- **AC-3**: Le bouton retour du navigateur ramène la page précédente à sa position de défilement, sans animation : l'essai de l'étape 1 a montré que Next 16.2 ne lance aucune transition sur `popstate`. (Texte d'origine : si le routeur permet d'animer le retour (essai de l'étape 1 du plan), il joue le carrousel inversé : la page précédente entre par la gauche, et le bouton suivant joue le carrousel de l'aller. Sinon, retour et suivant changent de page directement, sans contourner le routeur.)
- **AC-4**: Une page qui arrive par un lien commence en haut.
- **AC-5**: Si la page suivante n'est pas encore prête, l'ancienne reste affichée telle quelle. La pastille cliquée (nav ou pied) reste retournée et pulse doucement jusqu'au départ du carrousel.
- **AC-6**: Avec `prefers-reduced-motion: reduce`, la transition est un fondu enchaîné de 0,3 s, sans déplacement ni changement de taille. La nav ne bouge pas et la pastille ne pulse pas.
- **AC-7**: Un navigateur sans View Transitions change de page directement, sans animation, et les intros de la nouvelle page ne sont pas retardées.
- **AC-8**: Après la transition, l'URL et le titre de l'onglet sont ceux de la nouvelle page. Le focus clavier est sur son titre principal (`h1`), et le lecteur d'écran annonce la nouvelle page.
- **AC-9**: Après un carrousel (ou le fondu), la nouvelle page arrive complète : ses animations d'entrée se posent dans leur état final sans jouer, pour que la carte qui glisse ne soit jamais vide. Elles jouent toujours au premier chargement et sans support ; les apparitions au défilement restent. (Révisé pendant le build, décision de l'engineer : la version « après le carrousel » faisait glisser une carte vide.)
- **AC-10**: Pas de carrousel pour le changement de langue, une ancre dans la même page, un lien vers la page courante, un lien externe ou un téléchargement.
- **AC-11**: Sur téléphone, le carrousel est le même, avec le rayon de carte mobile du cadre (1,6em).

## Options considered

### Option 1: View Transitions (React `ViewTransition` + `experimental.viewTransition` de Next)

Le navigateur capture l'écran actuel, React rend la nouvelle page, puis des animations CSS déplacent l'image de l'ancienne et le rendu vivant de la nouvelle.

**Pros**:
- La page qui arrive est la vraie page, rendue par le routeur ; l'ancienne reste affichée tant que la nouvelle n'est pas prête.
- Peu de code : des classes CSS et un composant ; le repli sans support est gratuit (changement direct).

**Cons**:
- Le drapeau de Next est encore expérimental.
- Pendant 1,45 s, la page ne répond pas aux clics.
- Le sens du retour arrière n'est pas fourni par `Link` : il faut le détecter.

### Option 2: GSAP et copie de l'ancienne page dans un calque

Au clic, on clone le DOM visible dans un calque fixe, le routeur rend la nouvelle page dessous, et GSAP anime les deux.

**Pros**:
- Marche dans tous les navigateurs, et GSAP est déjà là.

**Cons**:
- La copie perd vidéos, canvas, état des composants et styles calculés.
- Il faut synchroniser le calque avec le cycle du routeur, ce qui coûte cher et casse facilement (retour arrière, clic pendant l'animation).

## Decision

**Chosen option**: Option 1: View Transitions.

La transition de page passe par `<ViewTransition>` de React, activé par `experimental.viewTransition` dans `next.config.mjs`, avec deux types de transition, `carrousel-avant` et `carrousel-retour`, et des animations CSS sur les pseudo-éléments `::view-transition-*`.

**Implementation skills**: aucun skill installé dans le projet ne couvre les View Transitions ; les skills `gsap-skills` servent seulement à ne pas casser les intros existantes.

## Rationale

Les deux exigences fortes de la direction sont : rien ne s'intercale, et c'est la vraie page qui arrive. Les View Transitions les remplissent par construction : le navigateur garde la photo de l'ancienne page jusqu'au rendu de la nouvelle, et ce qui entre est la page vivante. La copie du DOM (option 2) ne garantit ni l'un ni l'autre sans un code de synchronisation fragile.

Le drapeau expérimental est un risque mesuré. React 19.3.1 exporte `ViewTransition` en version stable, et Next 16.2 documente le guide et le prop `transitionTypes` de `Link`. Si le drapeau casse un jour, le repli est un changement de page direct, c'est-à-dire le comportement d'un site classique, pas une panne.

Choix tranchés à la conception :

- **Le retour arrière passe d'abord par un essai.** La documentation de React indique qu'une navigation par `popstate` n'est pas animée tant que le routeur n'utilise pas la Navigation API, et Next 16.2 passe par `popstate`. Un écouteur externe ne peut pas ajouter de type à la transition interne du routeur. L'étape 1 du plan le vérifie. Si l'animation est impossible, le retour change de page directement (décision de l'engineer) : on ne contourne pas le routeur, ce qui serait fragile et doublerait le balayage natif de Safari. Si l'animation est possible, le sens se lit par la Navigation API (`navigationType === "traverse"`, comparaison des index).
- **Un composant `PageLink` remplace `next/link` partout.** Il pose `transitionTypes={["carrousel-avant"]}`. Sinon, il faudrait se souvenir du prop sur chaque lien, et un lien oublié perdrait le carrousel en silence.
- **Le déclencheur est un témoin, la racine garde son nom.** L'essai a montré que React ne lance une View Transition que si une frontière `<ViewTransition>` a une animation à jouer, et qu'il neutralise la capture de la fenêtre quand aucune frontière ne la touche, sauf si `html` porte déjà `view-transition-name` en style direct. `TransitionPilot` rend donc un témoin d'un pixel, réglé sur l'adresse (`key={pathname}`), animé seulement pour `carrousel-avant`, et pose `view-transition-name: root` en style direct sur `html`. Ce point dépend du comportement interne de React 19.3 : à revérifier à chaque montée de React.
- **(Remplacé pendant le build, voir AC-9) Le délai des intros se réserve en deux fois.** Au clic, un écouteur global en phase de capture pose une réserve de garde, pour que la nouvelle page ne lance rien avant le départ. Puis le `useLayoutEffect` de `TransitionPilot` sur `usePathname` (monté avant `main`, donc exécuté avant les effets des pages) remplace cette réserve par la durée réelle mesurée depuis ce moment : 1,45 s + 0,1 s, ou 0,3 s + 0,1 s en mouvement réduit, ou 0 sans support. Une réserve posée seulement au clic expirerait sur un réseau lent, et les intros joueraient sous le carrousel. `cover.ts` gagne donc un `setCover(durée)` qui remplace, à côté de `reserveCover` qui garde le maximum. Rien n'est réservé tant que le préchargeur est actif.
- **Le signal d'attente passe par `useLinkStatus`** (Next), dans `FlipPill`. Il ne s'allume que si la route n'était pas préchargée, donc il reste rare.

## Feature design

**Data model sketch**: aucune donnée. La feature ne touche ni Sanity ni le schéma.

**State transitions**:
`repos → en attente (clic, page pas prête ; la pastille pulse) → carrousel (1,45 s, ou fondu de 0,3 s) → arrivée (focus sur h1, intros) → repos`. Sans support : `repos → arrivée` directement.

**Géométrie du carrousel** (aller ; le retour, s'il est animé, en est le miroir) :

| Temps | Ancienne page (capture de la fenêtre) | Nouvelle page |
|---|---|---|
| 1 : 0 à 24 % (0,35 s) | `scale(1)` vers `scale(0.8)`, rayon 0 vers rayon de carte | hors champ à droite, invisible |
| 2 : 24 à 72 % (0,7 s) | `translateX(0)` vers `translateX(calc(-100% - 12px))` à l'échelle 0,8 | `translateX(calc(100% + 12px))` vers `translateX(0)` à l'échelle 0,8, rayon de carte |
| 3 : 72 à 100 % (0,4 s) | sortie, invisible | `scale(0.8)` vers `scale(1)`, rayon de carte vers 0 |

- `transform-origin` au centre de la fenêtre ; l'intervalle de 12 px est `--space-page-margin`.
- La courbe `--motion-page-transition-easing` s'applique à chaque temps (par keyframe, `animation-timing-function`), pas à l'animation entière : sinon les bornes de 24 % et 72 % se déforment.
- Le rayon se lit en pixels, divisé par l'échelle pour donner le rayon voulu à l'écran : `--radius-card` (40 px) au-dessus de 760 px, et un nouveau jeton `--radius-card-mobile: 25.6px` (1,6em à 16 px) en dessous, déclaré sur `:root` en `@media (max-width: 760px)`. Un `em` ne vaut rien dans un pseudo-élément de transition.
- Le fond du site est noir : les angles ne se voient bien que sur la bande lavande. Ce n'est pas un défaut.
- Seule la racine est animée : `::view-transition-old(root)` et `::view-transition-new(root)`. L'enveloppe `<ViewTransition>` de `{children}` sert de déclencheur, sans nom visible. Nommer `main` le sortirait de la capture de la fenêtre et capturerait toute la hauteur du document. L'étape 1 le prouve ; si React ne déclenche pas sans nom, l'enveloppe passe à `.site-page` entier et les animations visent son nom.
- Chaque règle d'animation est conditionnée au type, avec `:root:active-view-transition-type(carrousel-avant)`. Hors type, on pose `::view-transition-group(root) { animation: none }` pour couper le fondu par défaut du navigateur.
- La nav : `view-transition-name: site-nav`, montée `translateY(-150%)` au temps 1, descente au temps 3, `animation-fill-mode: both` (sinon une image de clignotement). Au clic, `SiteNav` force `folded = false` avant le rendu de la nouvelle page, pour que la nav capturée soit dépliée aux deux bouts.
- Pulsation de la pastille en attente : opacité de 1 à 0,6, 900 ms, en boucle, tant que `pending` est vrai (jusqu'au départ du carrousel). Elle est coupée sous mouvement réduit.

**API surface** (interface de code, pas de route HTTP) :

| Élément | Rôle | Entrées | Sorties |
|---|---|---|---|
| `next.config.mjs` | active `experimental.viewTransition` | aucune | aucune |
| `<ViewTransition>` dans `app/layout.tsx` | enveloppe `{children}` de `main` | `enter`/`exit` par type : `carrousel-avant`, `carrousel-retour`, `default: "none"` | classes sur les pseudo-éléments |
| `components/ui/PageLink.tsx` | remplace `next/link` pour les liens internes | les props de `Link` | `Link` avec `transitionTypes={["carrousel-avant"]}` |
| `components/layout/frame/TransitionPilot.tsx` (client, monté avant `main`) | réserve des intros, Lenis, verrou pendant la transition, focus à l'arrivée, sens du retour si animé | clic en capture, `usePathname` (`useLayoutEffect`), `navigate` ou `popstate` | `setCover(durée)`, `lenisInstance?.scrollTo(0, { immediate: true, force: true })` puis `stop()` et `start()`, `h1.focus()` |
| `lib/animations/cover.ts` | ajoute `setCover(durée)` | durée en secondes | remplace la réserve courante |
| `app/styles/transition.css` | les keyframes du carrousel, du fondu et de la nav | classes de type | animations |
| `FlipPill` | signal d'attente | `useLinkStatus().pending` | `data-pending` qui garde la face retournée et lance la pulsation |

**Value sourcing**:

| Action | Value produced / displayed | Source |
|---|---|---|
| Lancer le carrousel | type `carrousel-avant` | `PageLink` (prop `transitionTypes`) |
| Retour arrière | animé ou non | résultat de l'essai de l'étape 1 ; si animé, type `carrousel-retour` par la Navigation API (`navigationType === "traverse"`, index plus petit) |
| Clic pendant la transition | ignoré | drapeau `enTransition` de `TransitionPilot`, vrai du départ jusqu'à `transition.finished` ; en phase de capture, `preventDefault()` sur les clics de liens internes |
| Lien vers la page courante | pas de navigation | `pathname + search` normalisés de la cible comparés à ceux de la page, à l'écoute du clic ; un `#hash` seul reste une ancre |
| Durées et courbe | 1,45 s ; temps 0,35 / 0,7 / 0,4 s | jeton `--motion-page-transition-duration` (`tokens.css`) ; les trois temps sont des fractions de ce jeton (24 %, 72 %, 100 %) |
| Taille des cartes | 80 % | constante de `transition.css` (décidée ici) |
| Coins des cartes | rayon de carte | jeton `--radius-card` ; sous 760 px, 1,6em comme `.site-card` |
| Fond autour des cartes | noir | jeton `--color-background` sur `::view-transition` |
| Fondu réduit | 0,3 s | `@media (prefers-reduced-motion: reduce)` dans `transition.css` |
| Support | animer ou non | `typeof document.startViewTransition === "function"` |
| Intros sautées | pendant 1,55 s ou 0,4 s après l'arrivée | `marquerArrivee(durée)` dans le `useLayoutEffect` de `TransitionPilot` ; `introSautee()` lu par `useSplitIntro`, `Reveal` et la page Contact (`lib/animations/cover.ts`). Ligne d'origine, remplacée : | support × `prefersReducedMotion()` (`lib/gsap.ts`), passé à `setCover` dans le `useLayoutEffect` de `TransitionPilot` ; réserve de garde au clic |
| Défilement pendant la transition | bloqué | `lenisInstance?.stop()` au départ, `start()` à `transition.finished` ; Lenis est nul sous mouvement réduit |
| Pastille en attente | `pending` | `useLinkStatus()` dans `FlipPill` |
| Position au retour | défilement restauré | restauration du navigateur et de Next ; Lenis resynchronisé (`lenisInstance.resize()`, puis `scrollTo` sur `window.scrollY` sans animation) |
| Position à l'aller | haut de page | `Link` (`scroll` vrai) plus `lenisInstance?.scrollTo(0, { immediate: true, force: true })` dans le `useLayoutEffect`, avant la capture de la nouvelle page ; au retour, `lenisInstance?.resize()` seulement |
| Focus à l'arrivée | `h1` de la nouvelle page | `TransitionPilot`, posé dans le `useLayoutEffect` puis de nouveau à `transition.finished` (il passe après le focus géré par Next) : `document.querySelector("main h1")`, `tabindex="-1"`, `preventScroll` ; à défaut, `main` ; `h1[tabindex="-1"]:focus { outline: none }` |
| Titre et annonce | titre de l'onglet, annonce | `metadata` de chaque page ; annonceur de route intégré à Next |
| Nav qui monte et descend | `view-transition-name: site-nav` | `.site-nav` dans `frame.css`, animée par type |

**Key invariants**:
- Toute transition sans type (changement de langue, `router.refresh`, mise à jour de contenu) n'anime rien : `default: "none"` partout.
- Aucun import de `next/link` hors de `PageLink.tsx`.
- Chaque page a exactement un `h1`, y compris `/projets/[slug]` quand le titre manque dans Sanity (titre de repli).
- Aucun `loading.tsx` ni `Suspense` de page : il remplacerait la photo de l'ancienne page par un squelette.
- Toute règle d'animation de transition est conditionnée au type.
- Tout appel à Lenis passe par `lenisInstance?.` (nul sous mouvement réduit).
- Les durées viennent des jetons de mouvement, jamais d'un nombre écrit en dur hors de `transition.css`.
- L'ancienne `PageTransition` et la classe `.jm-page-transition` disparaissent.

**Security model**: sans objet. La feature ne lit ni n'écrit aucune donnée.

**Critical test scenarios**:
- Happy path : de l'accueil vers Services, capture image par image ; à aucun moment l'écran n'est vide ou d'une seule couleur, et les trois temps durent 0,35, 0,7 et 0,4 s (± 50 ms). Vérifie **AC-1**, **AC-2**, **AC-4**.
- Retour : Services, puis retour du navigateur ; la page précédente revient à la position de défilement quittée, par la gauche si l'essai a permis l'animation, directement sinon. Vérifie **AC-3**.
- Clic pendant le carrousel : un second clic sur une pastille ne fait rien, l'animation va au bout. Vérifie **AC-1**.
- Réseau lent et intros : les titres de la nouvelle page ne commencent à se découper qu'après la reprise de l'écran. Vérifie **AC-9**.
- Réseau lent (limitation à 3G, route non préchargée) : la pastille pulse et l'ancienne page reste affichée jusqu'au départ. Vérifie **AC-5**.
- Moins d'animation (émulé) : fondu de 0,3 s, nav immobile. Vérifie **AC-6**.
- Sans support (`document.startViewTransition` supprimé avant le chargement) : changement direct, intros immédiates. Vérifie **AC-7**, **AC-9**.
- Clavier : Tab sur une pastille, Entrée ; après la transition, `document.activeElement` est le `h1` et le titre a changé. Vérifie **AC-8**.
- Non-déclencheurs : la langue, une ancre, la page courante, le CV en téléchargement ; aucun carrousel. Vérifie **AC-10**.
- 390 px : même carrousel, rayon 1,6em. Vérifie **AC-11**.

## Build plan

Tracer Bullet : d'abord un essai sur le point incertain, puis un trajet complet (un lien de la nav, l'aller) prouvé dans le navigateur, puis le reste par couches.

1. Essai : activer `experimental.viewTransition`, poser `<ViewTransition>` sans nom autour de `{children}`, puis vérifier deux choses dans Chromium. D'abord, que React déclenche bien une transition de la racine sur une navigation typée ; sinon, l'enveloppe passe à `.site-page`. Ensuite, si un `popstate` (bouton retour) peut être animé. Consigner le résultat dans la spec (une ligne dans `## Follow-up`). Satisfait **AC-1**, **AC-3**.
2. Écrire `transition.css` avec les trois temps de l'aller, selon la géométrie, conditionnés au type. Ajouter le jeton `--radius-card-mobile` dans `tokens.css`. Essayer sur une pastille de la nav. Satisfait **AC-1**, **AC-11**.
3. Sortir la nav de la capture (`view-transition-name: site-nav`), forcer son dépliage au clic, l'animer. Satisfait **AC-2**.
4. Créer `PageLink`, remplacer les 7 fichiers qui importent `next/link` (dont `FlipPill` et le logo de `SiteNav`), et ajouter un contrôle qui échoue si `from "next/link"` apparaît hors de `PageLink.tsx` (script lancé par `npm run verify`). Les liens externes, de téléchargement et d'ancre restent des `<a>`. Satisfait **AC-1**, **AC-10**.
5. Écrire `TransitionPilot` : la réserve de garde au clic, `setCover` dans le `useLayoutEffect` (rien pendant le préchargeur), le haut de page et l'arrêt de Lenis, le verrou des clics pendant la transition, la comparaison avec la page courante. Ajouter `setCover` à `cover.ts`. Satisfait **AC-4**, **AC-7**, **AC-9**, **AC-10**.
6. Le focus : `h1` garanti sur chaque page (titre de repli sur `/projets/[slug]`), `tabindex="-1"`, focus posé à l'arrivée, pas d'anneau visible. Satisfait **AC-8**.
7. Le retour selon le résultat de l'essai : carrousel inversé (type `carrousel-retour`, keyframes miroir) s'il est possible, sinon changement direct ; dans les deux cas `lenisInstance?.resize()` et position restaurée. Satisfait **AC-3**.
8. Le fondu de 0,3 s sous `prefers-reduced-motion`, puis le signal d'attente dans `FlipPill` (`useLinkStatus`, `data-pending`, pulsation). Satisfait **AC-5**, **AC-6**.
9. Supprimer `PageTransition.tsx`, sa ligne commentée dans `layout.tsx` et `.jm-page-transition`. Satisfait **AC-1** (rien ne s'intercale).

## Consequences

**Positive**:
- La transition montre la vraie page, sans code de synchronisation avec le routeur.
- Un navigateur sans support garde un site complet : il perd seulement l'animation.

**Negative / tradeoffs**:
- Le drapeau `experimental.viewTransition` peut changer entre deux versions de Next : chaque montée de version doit rejouer la vérification de la transition.
- Pendant 1,45 s, un clic ne fait rien (verrou voulu). Sur un site où l'on navigue beaucoup, cela peut sembler lent ; c'est le prix du geste choisi.
- L'ancienne page est une photo : une vidéo ou un défilement en cours s'y figent pendant le recul.
- Tout nouveau lien interne doit passer par `PageLink`, sinon il change de page sans carrousel.

**Neutral**:
- `next/link` n'est plus importé directement dans le code applicatif.
- `cover.ts` sert désormais au carrousel autant qu'au préchargeur.

## Follow-up

- [ ] Ajouter au `DESIGN.md` (prose du mouvement `page-transition`) les trois temps, les 80 % et le signal d'attente, une fois validés à l'écran.
- [ ] Au `/sync` : consigner dans `AGENTS.md` la règle « un lien interne passe par `PageLink` ».
- [x] Résultat de l'essai de l'étape 1 : une enveloppe sans animation ne déclenche rien, React neutralise la racine sans nom en style direct, et le retour arrière (`popstate`) ne lance aucune transition. Le build suit ces trois constats.
- [ ] Vérifier dans Safari et Firefox récents (les View Transitions entre documents du même site y sont arrivées plus tard que dans Chromium).
