# 0002. Transition de page en carrousel par les View Transitions

**Date**: 2026-12-17
**Status**: Accepted

## Summary

Quand on change de page, la page qui part devient une carte et recule dans un carrousel en 3D, la vraie page suivante arrive de biais par la droite, le carrousel tourne, puis elle avance et reprend l'écran, en 1,45 s, comme dans la maquette validée. On s'appuie sur les View Transitions du navigateur (il photographie l'ancienne page et anime la nouvelle), branchées sur le routeur de Next.js : pas d'iframe, pas de copie de page, et l'ancienne page reste affichée tant que la nouvelle n'est pas prête. Le retour arrière joue le carrousel à l'envers, « moins d'animation » donne un fondu de 0,3 s, et un navigateur trop ancien change simplement de page.

## Requirements

**User stories**:
- En tant que visiteur, je veux passer d'une page à l'autre sans écran vide, pour sentir un seul site qui se déplace plutôt qu'une suite de chargements.
- En tant que visiteur au clavier ou au lecteur d'écran, je veux savoir où j'arrive et reprendre la navigation depuis le contenu de la nouvelle page.
- En tant que visiteur sensible au mouvement, je veux une transition courte et sans déplacement.

**Acceptance criteria**:
- **AC-1**: Un clic sur un lien interne vers une autre page joue en 1,45 s le carrousel en 3D de la maquette validée (géométrie plus bas) : l'écran visible s'arrondit et recule au fond, la nouvelle page arrive de biais par la droite, le carrousel tourne, puis la nouvelle carte avance et reprend tout l'écran. Autour des cartes, on voit le fond noir du site ; jamais d'écran vide, de carte de couleur ni de clignotement.
- **AC-2**: Ce qui recule est tout l'écran visible au moment du clic (bande, carte ou pied selon le défilement). La navigation n'en fait pas partie : elle monte au départ et redescend à l'arrivée.
- **AC-3**: Le bouton retour du navigateur ramène la page précédente à sa position de défilement, sans animation : l'essai de l'étape 1 a montré que Next 16.2 ne lance aucune transition sur `popstate`. (Texte d'origine : si le routeur permet d'animer le retour (essai de l'étape 1 du plan), il joue le carrousel inversé : la page précédente entre par la gauche, et le bouton suivant joue le carrousel de l'aller. Sinon, retour et suivant changent de page directement, sans contourner le routeur.)
- **AC-4**: Une page qui arrive par un lien commence en haut.
- **AC-5**: Si la page suivante n'est pas encore prête, l'ancienne reste affichée telle quelle. La pastille cliquée (nav ou pied) reste retournée et pulse doucement jusqu'au départ du carrousel.
- **AC-6**: Avec `prefers-reduced-motion: reduce`, la transition est un fondu enchaîné de 0,3 s, sans déplacement ni changement de taille. La nav ne bouge pas et la pastille ne pulse pas.
- **AC-7**: Un navigateur sans View Transitions change de page directement, sans animation, et les intros de la nouvelle page ne sont pas retardées.
- **AC-8**: Après la transition, l'URL et le titre de l'onglet sont ceux de la nouvelle page. Le focus clavier est sur son titre principal (`h1`), et le lecteur d'écran annonce la nouvelle page.
- **AC-9**: Après un carrousel (ou le fondu), la nouvelle page arrive complète : ses animations d'entrée se posent dans leur état final sans jouer, pour que la carte qui glisse ne soit jamais vide. Elles jouent toujours au premier chargement et sans support ; les apparitions au défilement restent. (Révisé pendant le build, décision de l'engineer : la version « après le carrousel » faisait glisser une carte vide.)
- **AC-10**: Pas de carrousel pour le changement de langue, une ancre dans la même page, un lien vers la page courante, un lien externe ou un téléchargement.
- **AC-11**: Sur téléphone, le carrousel est le même, avec le rayon de carte mobile du cadre (`--radius-card-mobile`, 25,6 px).

## Decision

**Chosen option**: Option 1: View Transitions.

La transition de page passe par `<ViewTransition>` de React, activé par `experimental.viewTransition` dans `next.config.mjs`, avec deux types de transition, `carrousel-avant` et `carrousel-retour`, et des animations CSS sur les pseudo-éléments `::view-transition-*`.

**Implementation skills**: aucun skill installé dans le projet ne couvre les View Transitions ; les skills `gsap-skills` servent seulement à ne pas casser les intros existantes.

## Rationale

Le raisonnement et les options écartées : voir [rationale.md](rationale.md).

## Feature design

**Data model sketch**: aucune donnée. La feature ne touche ni Sanity ni le schéma.

**State transitions**:
`repos → en attente (clic, page pas prête ; la pastille pulse) → carrousel (1,45 s, ou fondu de 0,3 s) → arrivée (focus sur h1, intros) → repos`. Sans support : `repos → arrivée` directement.

**Géométrie du carrousel** : celle de la maquette validée, reprise telle quelle (`docs/design/directions/e-da-slush/mouvement.js`, fonction `partir()`). Un carrousel en 3D : chaque carte porte `perspective(1000px) translate3d(x, 0, z) rotateY(a)`, la courbe « net » (`--motion-page-transition-easing`) à chaque étape, et les étapes se chevauchent.

| Étape | Ancienne page (capture de la fenêtre) | Nouvelle page |
|---|---|---|
| 0 → 0,5 s | recule au fond (`z` de 0 à −85vw), rayon 0 vers rayon de carte | |
| 0,1 → 0,6 s | | de hors champ à droite (`x` 200 %, `z` −50vw, `rotateY(-45deg)`) vers la droite du carrousel (`x` 100 %, `z` −85vw, `rotateY(-22.5deg)`), rayon de carte |
| 0,45 → 1 s | vers la gauche du carrousel (`x` −100 %, `z` −85vw, `rotateY(22.5deg)`) | vers le centre (`x` 0, `z` −85vw, `rotateY(0)`) |
| 0,9 → 1,45 s | sort à gauche (`x` −200 %, `z` −50vw, `rotateY(45deg)`) | avance (`z` 0) et reprend l'écran, rayon vers 0 |

- Les images clés de `transition.css` sont l'échantillon, tous les 2 %, de cette chronologie GSAP rejouée telle quelle : on ne les retouche pas à la main, on les régénère depuis la maquette. Leurs pourcentages sont des fractions du jeton de durée.
- Ce qui est pris au site plutôt qu'à la maquette : la vraie page suivante, capturée par le navigateur (pas d'iframe) ; le rayon des cartes du site, `--radius-card` (40 px) au-dessus de 760 px et `--radius-card-mobile` (25,6 px) en dessous, à la place des 2em de la maquette (un `em` ne vaut rien dans un pseudo-élément de transition) ; la durée et la courbe, lues dans les jetons.
- Le fond du site est noir : les angles ne se voient bien que sur la bande lavande. Ce n'est pas un défaut.
- Seule la racine est animée : `::view-transition-old(root)` et `::view-transition-new(root)`. Le déclencheur est un témoin d'un pixel rendu par `TransitionPilot` (`<ViewTransition key={pathname}>`, animé seulement pour `carrousel-avant`), et `html` porte `view-transition-name: root` en style direct : sans ce style, React neutralise la capture de la fenêtre (constat de l'essai, à revérifier à chaque montée de React).
- Chaque règle d'animation est conditionnée au type, avec `:root:active-view-transition-type(carrousel-avant)`. Hors type, toutes les animations de transition sont coupées (`:root:not(:active-view-transition-type(carrousel-avant))`, groupes, anciennes et nouvelles vues) : sans cela, une navigation sans type jouait le fondu de 0,25 s du navigateur (constat de `/check verify`).
- La nav, comme dans la maquette : `view-transition-name: site-nav` ; l'ancienne monte de 160 % en 0,4 s au départ ; la nouvelle reste en haut pendant tout le carrousel (`html[data-nav-attente]`, posé par `TransitionPilot`), puis la vraie tombe en 0,8 s avec la courbe « net » une fois la page posée. Au clic, `SiteNav` force `folded = false` avant le rendu de la nouvelle page, pour que la nav capturée soit dépliée aux deux bouts.
- Pulsation de la pastille en attente : opacité de 1 à 0,6, 900 ms, en boucle, tant que `pending` est vrai (jusqu'au départ du carrousel). Elle est coupée sous mouvement réduit.

**API surface** (interface de code, pas de route HTTP) :

| Élément | Rôle | Entrées | Sorties |
|---|---|---|---|
| `next.config.mjs` | active `experimental.viewTransition` | aucune | aucune |
| `<ViewTransition>` témoin dans `TransitionPilot` | déclenche la transition sur un changement d'adresse typé | `key={pathname}`, `enter`/`exit` : `carrousel-avant`, `default: "none"` | la transition de la racine |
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
| Durées et courbe | 1,45 s ; étapes de la maquette | jeton `--motion-page-transition-duration` (`tokens.css`) ; les étapes sont des fractions de ce jeton, échantillonnées depuis `mouvement.js` |
| Profondeur, rotations, perspective | `z` −85vw et −50vw, 22,5° et 45°, 1000 px | la maquette validée (`mouvement.js`, `PLACES`) |
| Coins des cartes | rayon de carte | jeton `--radius-card` ; sous 760 px, `--radius-card-mobile` |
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
- Happy path : de l'accueil vers Services, capture image par image ; à aucun moment l'écran n'est vide ou d'une seule couleur, et les images, aux mêmes instants, correspondent à celles de la maquette. Vérifie **AC-1**, **AC-2**, **AC-4**.
- Retour : Services, puis retour du navigateur ; la page précédente revient à la position de défilement quittée, par la gauche si l'essai a permis l'animation, directement sinon. Vérifie **AC-3**.
- Clic pendant le carrousel : un second clic sur une pastille ne fait rien, l'animation va au bout. Vérifie **AC-1**.
- Réseau lent et intros : les titres de la nouvelle page ne commencent à se découper qu'après la reprise de l'écran. Vérifie **AC-9**.
- Réseau lent (limitation à 3G, route non préchargée) : la pastille pulse et l'ancienne page reste affichée jusqu'au départ. Vérifie **AC-5**.
- Moins d'animation (émulé) : fondu de 0,3 s, nav immobile. Vérifie **AC-6**.
- Sans support (`document.startViewTransition` supprimé avant le chargement) : changement direct, intros immédiates. Vérifie **AC-7**, **AC-9**.
- Clavier : Tab sur une pastille, Entrée ; après la transition, `document.activeElement` est le `h1` et le titre a changé. Vérifie **AC-8**.
- Non-déclencheurs : la langue, une ancre, la page courante, le CV en téléchargement ; aucun carrousel. Vérifie **AC-10**.
- 390 px : même carrousel, rayon `--radius-card-mobile`. Vérifie **AC-11**.

## Build plan

Tracer Bullet : d'abord un essai sur le point incertain, puis un trajet complet (un lien de la nav, l'aller) prouvé dans le navigateur, puis le reste par couches.

1. Essai : activer `experimental.viewTransition`, poser `<ViewTransition>` sans nom autour de `{children}`, puis vérifier deux choses dans Chromium. D'abord, que React déclenche bien une transition de la racine sur une navigation typée ; sinon, l'enveloppe passe à `.site-page`. Ensuite, si un `popstate` (bouton retour) peut être animé. Consigner le résultat dans la spec (une ligne dans `## Follow-up`). Satisfait **AC-1**, **AC-3**.
2. Écrire `transition.css` avec les étapes de l'aller, selon la géométrie, conditionnés au type. Ajouter le jeton `--radius-card-mobile` dans `tokens.css`. Essayer sur une pastille de la nav. Satisfait **AC-1**, **AC-11**.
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

- [ ] Ajouter au `DESIGN.md` (prose du mouvement `page-transition`) le carrousel en 3D repris de la maquette, la nav qui tombe après l'arrivée et le signal d'attente, une fois validés à l'écran.
- [ ] Au `/sync` : consigner dans `AGENTS.md` la règle « un lien interne passe par `PageLink` ».
- [x] Résultat de l'essai de l'étape 1 : une enveloppe sans animation ne déclenche rien, React neutralise la racine sans nom en style direct, et le retour arrière (`popstate`) ne lance aucune transition. Le build suit ces trois constats.
- [ ] Vérifier dans Safari et Firefox récents (les View Transitions entre documents du même site y sont arrivées plus tard que dans Chromium).
