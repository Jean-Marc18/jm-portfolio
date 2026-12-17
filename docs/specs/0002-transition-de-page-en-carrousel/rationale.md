# 0002. Transition de page en carrousel par les View Transitions : raisonnement

## Context

La direction validée (`DESIGN.md`, mouvement `page-transition`, et `docs/design/direction.md`) veut une transition où rien ne s'intercale : ni carte de couleur (essayée puis rejetée : « on quitte une page, l'animation envoie directement à l'autre page »), ni écran noir. Les aperçus de direction l'ont simulée avec une iframe ; le produit doit passer par le routeur de Next.js.

Le site tourne sur Next 16.2 (App Router), React 19.3.1, GSAP et Lenis. Une ancienne `PageTransition` (rideau GSAP de couleur) est commentée dans `web/app/layout.tsx`. Les intros des pages (`useSplitIntro`, `Reveal`) savent déjà attendre la fin d'un recouvrement via `web/lib/animations/cover.ts`.

Les contraintes qui pèsent : la page qui arrive doit être la vraie page, pas un visuel ; le retour du navigateur doit marcher ; l'URL, le titre et le focus doivent suivre ; « moins d'animation » doit être respecté ; et le site doit rester utilisable dans un navigateur sans support.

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

## Rationale

Les deux exigences fortes de la direction sont : rien ne s'intercale, et c'est la vraie page qui arrive. Les View Transitions les remplissent par construction : le navigateur garde la photo de l'ancienne page jusqu'au rendu de la nouvelle, et ce qui entre est la page vivante. La copie du DOM (option 2) ne garantit ni l'un ni l'autre sans un code de synchronisation fragile.

Le drapeau expérimental est un risque mesuré. React 19.3.1 exporte `ViewTransition` en version stable, et Next 16.2 documente le guide et le prop `transitionTypes` de `Link`. Si le drapeau casse un jour, le repli est un changement de page direct, c'est-à-dire le comportement d'un site classique, pas une panne.

Choix tranchés à la conception :

- **Le retour arrière passe d'abord par un essai.** La documentation de React indique qu'une navigation par `popstate` n'est pas animée tant que le routeur n'utilise pas la Navigation API, et Next 16.2 passe par `popstate`. Un écouteur externe ne peut pas ajouter de type à la transition interne du routeur. L'étape 1 du plan le vérifie. Si l'animation est impossible, le retour change de page directement (décision de l'engineer) : on ne contourne pas le routeur, ce qui serait fragile et doublerait le balayage natif de Safari. Si l'animation est possible, le sens se lit par la Navigation API (`navigationType === "traverse"`, comparaison des index).
- **Un composant `PageLink` remplace `next/link` partout.** Il pose `transitionTypes={["carrousel-avant"]}`. Sinon, il faudrait se souvenir du prop sur chaque lien, et un lien oublié perdrait le carrousel en silence.
- **Le déclencheur est un témoin, la racine garde son nom.** L'essai a montré que React ne lance une View Transition que si une frontière `<ViewTransition>` a une animation à jouer, et qu'il neutralise la capture de la fenêtre quand aucune frontière ne la touche, sauf si `html` porte déjà `view-transition-name` en style direct. `TransitionPilot` rend donc un témoin d'un pixel, réglé sur l'adresse (`key={pathname}`), animé seulement pour `carrousel-avant`, et pose `view-transition-name: root` en style direct sur `html`. Ce point dépend du comportement interne de React 19.3 : à revérifier à chaque montée de React.
- **(Remplacé pendant le build, voir AC-9) Le délai des intros se réserve en deux fois.** Au clic, un écouteur global en phase de capture pose une réserve de garde, pour que la nouvelle page ne lance rien avant le départ. Puis le `useLayoutEffect` de `TransitionPilot` sur `usePathname` (monté avant `main`, donc exécuté avant les effets des pages) remplace cette réserve par la durée réelle mesurée depuis ce moment : 1,45 s + 0,1 s, ou 0,3 s + 0,1 s en mouvement réduit, ou 0 sans support. Une réserve posée seulement au clic expirerait sur un réseau lent, et les intros joueraient sous le carrousel. `cover.ts` gagne donc un `setCover(durée)` qui remplace, à côté de `reserveCover` qui garde le maximum. Rien n'est réservé tant que le préchargeur est actif.
- **Le signal d'attente passe par `useLinkStatus`** (Next), dans `FlipPill`. Il ne s'allume que si la route n'était pas préchargée, donc il reste rare.

