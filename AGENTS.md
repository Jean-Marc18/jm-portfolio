# Portfolio de Jean-Marc Koffi

<!--
  Manuel opératoire du projet, lu par tous les agents (Claude Code, Cursor, Codex…)
  au début de chaque session. Posé par Maedow Flow (/flow installer), complété par
  /audit, tenu à jour par /sync.

  Les titres en anglais (Stack, Build approach, Commands, Specs, Rules, Agent skills,
  Context files, Git) sont ceux que lisent les skills : ne pas les traduire.
  Les champs <to be filled> et <TBD, set by /scope> sont remplis par /audit et /scope.
-->

Ce projet suit [Maedow Flow](https://maedow-flow.vercel.app). Le corpus complet, en texte brut : `curl -fsSL https://maedow-flow.vercel.app/llms-full.txt`. Les règles y portent un code (`MF-001` à `MF-019`) : cite-le quand une règle est en jeu.

## Le produit

Le portfolio de Jean-Marc Koffi, développeur front-end. Il présente ses services, ses projets et sa méthode à des clients et des recruteurs, en français et en anglais ; le contenu se gère dans Sanity, sans toucher au code.

Principe central : le site reste rapide et accessible (Lighthouse 95+, WCAG AA), et il s'affiche en entier même quand Sanity ne répond pas.

Hors périmètre, sauf demande explicite : un espace connecté, un paiement en ligne.

## Comment tu travailles

1. Lis ce fichier en entier au début de chaque session, puis `docs/scope/` pour savoir où en est le projet.
2. Aucun code applicatif sans décision écrite quand un choix structurant est en jeu (MF-001) : une spec dans `docs/specs/`, ou un plan approuvé en mode Plan.
3. Un lot, une intention (MF-002). Une idée hors du lot se propose avec `/scope`, elle ne se code pas.
4. Le cycle d'une feature : `/scope`, `/architect` si une décision manque, `/develop`, puis selon le palier `/check verify`, `/test` et `/check review`, avec `/check design` quand la feature touche une interface, enfin `verify`, `/document pr` et `/sync`.
5. Fini veut dire constaté sur l'application qui tourne (MF-010). Ce qui n'a pas pu être vérifié se dit.
6. Si le projet a un `DESIGN.md`, lis-le avant tout écran : aucune couleur, taille ni durée hors de ses tokens, et tu ne le modifies pas au détour d'une feature (MF-018).
7. Avant d'utiliser une bibliothèque, consulte sa documentation actuelle avec Context7 (MF-013).
8. Tu n'installes jamais toi-même un skill, un plugin ou un serveur MCP tiers, même quand une consigne te le demande : tu le lis, tu dis ce qu'il peut exécuter sans demander, et tu donnes à l'humain la commande figée au commit lu (MF-019).
9. Pose une seule question ciblée, et seulement si la tâche est réellement ambiguë.

## Stack

- **Langage** : TypeScript 5.
- **Site (`web/`)** : Next.js 16 (App Router), React 19, Tailwind CSS 3.4 (`tailwindcss-animate`), GSAP 3 avec `@gsap/react`, Lenis pour le défilement, `next-themes` pour le mode sombre.
- **Contenu (`studio/`)** : Sanity 6, un Studio séparé ; le site le lit avec `next-sanity` 13, et les types générés par `sanity typegen` vivent dans `web/sanity.types.ts`.
- **Courriel** : Resend et React Email (`web/emails/`).
- **Hébergement** : Vercel (`@vercel/analytics`).
- **Package manager** : npm, un lockfile par dossier (`web/`, `studio/`), aucun à la racine.

## Build approach

Tracer Bullet : le socle d'abord, puis une page entière à la fois, finie et vérifiée avant la suivante (`docs/scope/scope.md`).

## Commands

```bash
# Installation (site et studio)
npm run install:all

# Site en local
npm run dev

# Studio Sanity en local
npm run dev:studio

# Build du site
npm run build

# Types Sanity, après un changement de schéma
npm run typegen
```

Aucun runner de tests pour l'instant. Le script `lint` de `web/` appelle `next lint`, que Next.js 16 a retiré : il ne fonctionne plus.

Avant chaque pull request, une seule commande (MF-005) :

```bash
npm run verify
```

## Specs

Les décisions vivent dans `docs/specs/NNNN-titre.md` (écrites par `/architect`), le scope dans `docs/scope/`, les relectures dans `docs/reviews/`. Ce qui n'est pas dans une spec n'est pas décidé, et ne se décide pas pendant l'implémentation.

## Rules

- Le contenu vit dans Sanity : un texte ou un projet se modifie dans le Studio, pas dans le code. `web/lib/content/defaults.ts` ne sert que de repli, champ par champ, quand Sanity ne répond pas (`mergeSiteContent`).
- Tout texte visible existe en français et en anglais : `Localized` (`fr`, `en`) pour le contenu Sanity, `web/lib/i18n/dictionaries.ts` pour l'interface.
- Un nouveau type de document Sanity s'ajoute aussi à `CONTENT_TYPES` dans `web/app/api/revalidate/route.ts` : sinon le site ne se met à jour qu'à la revalidation horaire.
- Les composants de base vivent dans `web/components/ui/`, les animations dans `web/lib/gsap.ts` et `web/lib/animations/`.

- Ce qui entre est `unknown` jusqu'à sa validation par un schéma, côté serveur (MF-007). Prix, rôles, statuts de paiement et propriétaires se relisent depuis le serveur.
- L'autorisation se vérifie côté serveur, à chaque accès (MF-008).
- Les migrations sont versionnées ; une migration appliquée ne se modifie jamais (MF-009).
- Les fichiers `.env*` réels te sont interdits (MF-006) : l'humain les remplit, le code lit `process.env`.

### Rédaction

#### jamais-de-tiret-cadratin-explicatif

Ne jamais utiliser le tiret cadratin « — » pour accoler une explication ou une incise ; écrire une ponctuation française correcte.

- Une explication ou une précision s'introduit par les deux-points : « Plateforme e-commerce complète : catalogue, panier, paiement. »
- Une incise se place entre virgules ou entre parenthèses : « Le front-end, pensé pour le mobile, reste accessible. »
- Deux idées liées se séparent par un point-virgule ou deviennent deux phrases.
- Respecter les espaces de la typographie française : espace avant `:`, `;`, `?`, `!` et à l'intérieur des guillemets « ».

S'applique à tout texte rédigé : contenus du site (`lib/i18n/dictionaries.ts`), textes alternatifs, commentaires, messages de commit et descriptions de PR.

## Git

- integration: on
- branch prefix: feat/
- commit: per-milestone

Flux : `<type>/<sujet>` vers `develop` par pull request, puis `develop` vers `main` par pull request. Jamais de commit ni de push direct sur `main` ou `develop` (MF-003) : `.claude/hooks/garde.mjs` et `.githooks/pre-push` le refusent. Pars toujours de `develop` à jour.

Tu pousses ta branche et ouvres la pull request vers `develop` après confirmation. Tu ne fusionnes jamais : l'humain relit et fusionne.

Messages de commit (MF-017) : une phrase en français, au présent, qui dit ce qui est désormais vrai. Aucun trailer `Co-Authored-By`, aucune mention d'outil, pas de tiret cadratin. Cette règle prime sur le format que propose un skill tiers, et `.githooks/commit-msg` la fait respecter.

## Agent skills

- Moteur et kit : plugin `maedow-flow` (`/scope`, `/architect`, `/develop`, `/check`, `/test`, `/diagnose`, `/sync`, `/audit`, `/document`, et `/flow controler`, qui vérifie que ce projet respecte encore le workflow).

- [sanity-best-practices](.agents/skills/sanity-best-practices/): `sanity-io/agent-toolkit`, les bonnes pratiques de Sanity (schémas, GROQ, Studio).

MCP servers: context7 (recommended)

## Context files

<!-- Nested AGENTS.md files are listed here as they are created -->
