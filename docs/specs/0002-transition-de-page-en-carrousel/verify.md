# Verify: transition de page en carrousel · spec 0002 · updated 2026-12-17
_Steps derived from spec 0002 acceptance criteria. `/check verify` runs these; `/test` locks the durable ones._

Préparation : `npm run dev`, Chrome récent, `sessionStorage.setItem('jmk-preloaded','1')` pour sauter le préchargeur.

## UI / manual
- [ ] À 1440, depuis l'accueil défilé de 600 px, cliquer « Services » dans la nav → la page devient une carte à 80 % aux coins arrondis, glisse à gauche, Services entre par la droite déjà complète (titre visible), puis reprend l'écran ; fond noir autour, jamais d'écran vide ni de carte de couleur ; durée de 1,45 s (± 0,1 s) → AC-1, AC-9
- [ ] Pendant le même carrousel, observer la nav → elle monte pendant le recul et redescend à la reprise, dépliée → AC-2
- [ ] À l'arrivée → défilement à 0, `document.activeElement` est le `h1` de Services, sans anneau de focus visible, URL `/services` → AC-4, AC-8
- [ ] Travaux défilé de 800 px, aller sur Services, puis bouton retour → Travaux revient sans animation, à 800 px ; bouton suivant → Services sans animation → AC-3
- [ ] Réseau limité (latence 1,5 s, page non préchargée), cliquer « À propos » → la pastille reste sur sa face de couleur et pulse jusqu'au départ du carrousel ; l'ancienne page reste affichée → AC-5
- [ ] Émuler `prefers-reduced-motion: reduce`, changer de page → un fondu enchaîné de 0,3 s, rien ne bouge ni ne rétrécit, la nav reste en place, la pastille ne pulse pas → AC-6
- [ ] Supprimer `Document.prototype.startViewTransition` avant le chargement, changer de page → changement direct, l'intro du titre joue normalement, focus sur le `h1` → AC-7
- [ ] Cliquer la pastille de la page en cours, changer de langue avec le drapeau, cliquer « Télécharger mon CV » → aucun carrousel → AC-10
- [ ] Pendant un carrousel, cliquer une autre pastille → le clic est ignoré, la page d'arrivée reste celle du premier clic → AC-1
- [ ] À 390, ouvrir Contact depuis l'accueil → même carrousel, coins au rayon mobile du cadre, page complète à l'arrivée → AC-11, AC-9
- [ ] Après un carrousel, le titre de l'onglet est celui de la nouvelle page (aujourd'hui le titre par défaut sur les pages sans `metadata` propre, voir les features 6 à 11) → AC-8

## Commands
- [ ] `node web/scripts/liens.mjs` → « Liens internes : tous passent par PageLink. » ; ajouter un fichier qui importe `next/link` le fait échouer → AC-1, AC-10
- [ ] `npm run build` → build vert (le contrôle des liens tourne avant `next build`) → AC-1

## Value sourcing
- [ ] Durée : changer `--motion-page-transition-duration` (en ms ou en s) → la transition et la fenêtre des intros sautées suivent la nouvelle durée → AC-1, AC-9
- [ ] Rayon : à 761 puis 759 px de large, mesurer les coins de la carte en plein glissement → 40 px puis 25,6 px à l'écran → AC-1, AC-11
- [ ] Type : naviguer avec un `Link` sans `transitionTypes` (en console, via le routeur) → aucune transition → AC-10

## Acceptance-criteria coverage
- AC-1 étapes 1, 9, commandes · AC-2 étape 2 · AC-3 étape 4 · AC-4 étape 3 · AC-5 étape 5 · AC-6 étape 6 · AC-7 étape 7 · AC-8 étapes 3, 11 · AC-9 étapes 1, 10 · AC-10 étape 8, commandes · AC-11 étape 10
