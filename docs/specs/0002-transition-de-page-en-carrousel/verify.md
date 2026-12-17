# Verify: transition de page en carrousel · spec 0002 · updated 2026-12-17
_Steps derived from spec 0002 acceptance criteria. `/check verify` runs these; `/test` locks the durable ones._

Préparation : `npm run dev`, Chrome récent, `sessionStorage.setItem('jmk-preloaded','1')` pour sauter le préchargeur.

## UI / manual
- [x] À 1440, depuis l'accueil défilé de 600 px, cliquer « Services » dans la nav → la page devient une carte aux coins arrondis et recule au fond, Services arrive de biais par la droite déjà complète (titre visible), le carrousel tourne, puis Services avance et reprend l'écran ; aux mêmes instants (0,25 s, 0,5 s…), les images correspondent à celles de la maquette (`mouvement.js`) ; fond noir autour, jamais d'écran vide ni de carte de couleur ; durée de 1,45 s (± 0,1 s) → AC-1, AC-9
- [x] Pendant le même carrousel, observer la nav → elle monte au départ, reste en haut pendant le carrousel et tombe en 0,8 s une fois la page posée, dépliée → AC-2
- [x] À l'arrivée → défilement à 0, `document.activeElement` est le `h1` de Services, sans anneau de focus visible, URL `/services` → AC-4, AC-8
- [x] Travaux défilé de 800 px, aller sur Services, puis bouton retour → Travaux revient sans animation, à 800 px ; bouton suivant → Services sans animation → AC-3
- [x] Réseau limité (latence 1,5 s, page non préchargée), cliquer « À propos » → la pastille reste sur sa face de couleur et pulse jusqu'au départ du carrousel ; l'ancienne page reste affichée → AC-5
- [x] Émuler `prefers-reduced-motion: reduce`, changer de page → un fondu enchaîné de 0,3 s, rien ne bouge ni ne rétrécit, la nav reste en place, la pastille ne pulse pas → AC-6
- [x] Supprimer `Document.prototype.startViewTransition` avant le chargement, changer de page → changement direct, l'intro du titre joue normalement, focus sur le `h1` → AC-7
- [x] Cliquer la pastille de la page en cours, changer de langue avec le drapeau, cliquer « Télécharger mon CV » → aucun carrousel → AC-10
- [x] Pendant un carrousel, cliquer une autre pastille → le clic est ignoré, la page d'arrivée reste celle du premier clic → AC-1
- [x] À 390, ouvrir Contact depuis l'accueil → même carrousel, coins au rayon mobile du cadre, page complète à l'arrivée → AC-11, AC-9
- [x] Après un carrousel, le titre de l'onglet est celui de la nouvelle page (aujourd'hui le titre par défaut sur les pages sans `metadata` propre, voir les features 6 à 11) → AC-8

## Commands
- [x] `node web/scripts/liens.mjs` → « Liens internes : tous passent par PageLink. » ; ajouter un fichier qui importe `next/link` le fait échouer → AC-1, AC-10
- [x] `npm run build` → build vert (le contrôle des liens tourne avant `next build`) → AC-1

## Value sourcing
- [x] Durée : changer `--motion-page-transition-duration` (en ms ou en s) → la transition et la fenêtre des intros sautées suivent la nouvelle durée → AC-1, AC-9
- [x] Rayon : à 761 puis 759 px de large, mesurer les coins de la carte en plein glissement → 40 px puis 25,6 px à l'écran → AC-1, AC-11
- [x] Type : naviguer avec un `Link` sans `transitionTypes` (en console, via le routeur) → aucune animation : la page change d'un coup → AC-10

## Dernier passage
/check verify du 2026-12-17, sur le serveur de développement, dans Chrome piloté à 1440 et 390 px : PASS. 26 contrôles du script passent ; la navigation sans type a été vérifiée à part (une transition démarre mais n'anime rien). Étape 11 : le titre d'onglet suit la page là où elle a ses `metadata` ; les pages sans `metadata` gardent le titre par défaut jusqu'aux features 6 à 11. Non couverts : Safari, Firefox, un vrai lecteur d'écran.

## Acceptance-criteria coverage
- AC-1 étapes 1, 9, commandes · AC-2 étape 2 · AC-3 étape 4 · AC-4 étape 3 · AC-5 étape 5 · AC-6 étape 6 · AC-7 étape 7 · AC-8 étapes 3, 11 · AC-9 étapes 1, 10 · AC-10 étape 8, commandes · AC-11 étape 10
