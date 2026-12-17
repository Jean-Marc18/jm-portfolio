# 0003. L'accueil : le raisonnement

## Context

L'accueil actuel date de l'ancien design : un héros avec bannière, une bande de stack, les services, les projets en cartes, un bloc à propos et un bloc contact, avec des couleurs hors de la palette. La direction validée (`DESIGN.md`, maquette `docs/design/directions/e-da-slush/accueil.html`) dessine un tout autre accueil : quatre cartes (héros, projets en lignes, méthode, faits), un mouvement à ressort, six couleurs franches.

Le cadre (feature 4) et la transition (spec 0002) sont déjà en place : l'accueil n'a plus qu'à remplir sa carte. Deux contraintes du projet pèsent : le contenu vit dans Sanity, avec `defaults.ts` en repli, et le site doit s'afficher en entier quand Sanity ne répond pas.

Une leçon de la spec 0002 s'applique : une maquette validée fait foi pour la géométrie et le mouvement ; on lit ses valeurs dans son code, on ne les réinterprète pas. Mais on ne la recopie pas non plus : on la branche sur ce que le site a déjà.

## Options considered

### Option 1 : reprendre la maquette dans les composants du site

Des composants React qui reproduisent la maquette (mesures, textes, mouvement), branchés sur les jetons, `FlipPill`, `PageLink`, le cadre et Sanity.

**Pros** : fidèle à l'écran validé ; un seul système de couleurs, de pastilles et de navigation ; le contenu se gère dans le Studio.
**Cons** : il faut traduire le mouvement de la maquette en briques React, et ajouter des champs Sanity.

### Option 2 : coller le HTML et le CSS de la maquette

Reprendre `accueil.html` et `style.css` presque tels quels dans la page.

**Pros** : le plus rapide pour un premier rendu.
**Cons** : des couleurs en hex hors des jetons, une deuxième navigation et un deuxième pied, des textes en dur hors de Sanity, une seconde façon d'animer : tout ce que la refonte doit retirer.

### Option 3 : garder l'accueil actuel et le restyler

Garder les sections actuelles et leur appliquer la nouvelle direction.

**Pros** : rien ne disparaît de l'accueil.
**Cons** : ce n'est pas l'écran validé ; le scope l'exclut (la composition de la feature 6 est celle de la maquette).

## Rationale

L'option 1 est la seule qui tienne les deux exigences ensemble : l'écran validé, et un site qui reste un seul système. Les choix de Jean-Marc du 17/12/2026 la précisent : la couleur de chaque projet se choisit dans Sanity (liste fermée de la palette, la palette dans l'ordre en repli), la capture au survol reste, la liste montre tous les projets dans l'ordre du Studio, l'accroche et la méthode passent dans Sanity.

Pour le mouvement, Jean-Marc a choisi de construire les briques réutilisables dans ce lot plutôt que de concevoir la feature 3 d'abord : l'accueil est le premier à s'en servir, et cela évite un cycle complet. Les briques restent génériques (aucun texte ni sélecteur de l'accueil) pour que les pages suivantes les reprennent.

Choix tranchés au moment d'écrire, sans question : les libellés des boutons et les légendes des faits vont dans `dictionaries.ts` (ce sont des textes d'interface autour de valeurs Sanity), la deuxième option étant un champ Sanity par légende, plus lourd pour un texte qui ne change pas. Les faits lisent ce que Sanity a déjà (années d'expérience, dernier poste, langues, ville) plutôt que des champs nouveaux. « Net » et « ressort » passent par `CustomEase`, comme le prévoit `DESIGN.md`, plutôt que l'approximation `cubic-bezier` des jetons.
